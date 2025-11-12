import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Briefcase, BookOpen, TrendingUp, LogOut, User, Home, Target } from "lucide-react";
import { NavLink } from "@/components/NavLink";

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [recommendedJobs, setRecommendedJobs] = useState<any[]>([]);
  const [recommendedResources, setRecommendedResources] = useState<any[]>([]);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
      return;
    }

    const { data: profileData, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", session.user.id)
      .single();

    if (error) {
      toast.error("Failed to load profile");
      return;
    }

    setProfile(profileData);
    await fetchRecommendations(profileData);
  };

  const fetchRecommendations = async (userProfile: any) => {
    const { data: jobs } = await supabase
      .from("jobs")
      .select("*")
      .limit(3);

    const { data: resources } = await supabase
      .from("resources")
      .select("*")
      .limit(3);

    if (jobs) {
      const scoredJobs = jobs.map(job => {
        const userSkills = userProfile.skills || [];
        const overlap = job.required_skills.filter((skill: string) => 
          userSkills.some((userSkill: string) => 
            userSkill.toLowerCase() === skill.toLowerCase()
          )
        );
        const missing = job.required_skills.filter((skill: string) => 
          !userSkills.some((userSkill: string) => 
            userSkill.toLowerCase() === skill.toLowerCase()
          )
        );
        const score = Math.round((overlap.length / job.required_skills.length) * 100);
        return { ...job, score, overlap, missing };
      }).sort((a, b) => b.score - a.score);
      
      setRecommendedJobs(scoredJobs);
    }

    if (resources) {
      const scoredResources = resources.map(resource => {
        const userSkills = userProfile.skills || [];
        const relevance = resource.related_skills.some((skill: string) =>
          userSkills.some((userSkill: string) => 
            userSkill.toLowerCase() === skill.toLowerCase()
          )
        );
        return { ...resource, relevance };
      }).sort((a, b) => Number(b.relevance) - Number(a.relevance));
      
      setRecommendedResources(scoredResources);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/");
  };

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary-glow via-background to-secondary-glow">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-glow via-background to-secondary-glow">
      <nav className="glass-card sticky top-0 z-50 mb-8">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl font-bold">CareerOS</h1>
            <div className="hidden md:flex gap-4">
              <NavLink to="/dashboard" className="flex items-center gap-2 text-foreground font-medium">
                <Home className="w-4 h-4" />
                Dashboard
              </NavLink>
              <NavLink to="/jobs" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Briefcase className="w-4 h-4" />
                Jobs
              </NavLink>
              <NavLink to="/resources" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <BookOpen className="w-4 h-4" />
                Resources
              </NavLink>
              <NavLink to="/profile" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <User className="w-4 h-4" />
                Profile
              </NavLink>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 space-y-8">
        <div className="animate-fade-in">
          <h2 className="text-3xl font-bold mb-2">Welcome back, {profile.full_name}! 👋</h2>
          <p className="text-muted-foreground">Here's your personalized career dashboard</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Profile</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{profile.education_level || "Not set"}</div>
              <p className="text-xs text-muted-foreground">{profile.experience_level || "Set your experience"}</p>
              <div className="flex flex-wrap gap-1 mt-3">
                {(profile.skills || []).slice(0, 3).map((skill: string) => (
                  <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                ))}
                {profile.skills?.length > 3 && (
                  <Badge variant="outline" className="text-xs">+{profile.skills.length - 3}</Badge>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Career Track</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{profile.preferred_track || "Not set"}</div>
              <p className="text-xs text-muted-foreground">
                {profile.target_roles?.length || 0} target role(s)
              </p>
              <Button variant="link" className="px-0 mt-2" onClick={() => navigate("/profile")}>
                Update profile →
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Weekly Goal</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3 / 5</div>
              <p className="text-xs text-muted-foreground">Learning hours completed</p>
              <Progress value={60} className="mt-3" />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-primary" />
                    Top Job Matches
                  </CardTitle>
                  <CardDescription>Based on your skills and preferences</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate("/jobs")}>
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recommendedJobs.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Complete your profile to get personalized job recommendations
                </p>
              ) : (
                recommendedJobs.map((job) => (
                  <div key={job.id} className="p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{job.title}</h4>
                        <p className="text-sm text-muted-foreground">{job.company}</p>
                      </div>
                      <Badge variant={job.score >= 70 ? "default" : "secondary"}>
                        {job.score}% match
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm">
                      {job.overlap.length > 0 && (
                        <div>
                          <span className="text-green-600 dark:text-green-400 font-medium">✓ You have:</span>{" "}
                          {job.overlap.join(", ")}
                        </div>
                      )}
                      {job.missing.length > 0 && (
                        <div>
                          <span className="text-amber-600 dark:text-amber-400 font-medium">→ To learn:</span>{" "}
                          {job.missing.slice(0, 3).join(", ")}
                          {job.missing.length > 3 && ` +${job.missing.length - 3} more`}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-secondary" />
                    Your Learning Path
                  </CardTitle>
                  <CardDescription>Recommended resources for you</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate("/resources")}>
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recommendedResources.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Add skills to your profile to get learning recommendations
                </p>
              ) : (
                recommendedResources.map((resource) => (
                  <div key={resource.id} className="p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{resource.title}</h4>
                        <p className="text-sm text-muted-foreground">{resource.platform}</p>
                      </div>
                      <Badge variant="outline">{resource.cost_type}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {resource.related_skills.slice(0, 3).map((skill: string) => (
                        <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                      <span>{resource.level}</span>
                      {resource.duration_hours && <span>• {resource.duration_hours}h</span>}
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
