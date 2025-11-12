import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Briefcase, MapPin, Clock, Search, Bookmark, LogOut, User, BookOpen, Home } from "lucide-react";
import { NavLink } from "@/components/NavLink";

const Jobs = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<any[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [savedJobIds, setSavedJobIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    checkUser();
    fetchJobs();
  }, []);

  useEffect(() => {
    filterJobs();
  }, [searchTerm, experienceFilter, typeFilter, jobs]);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
      return;
    }

    const { data } = await supabase
      .from("saved_jobs")
      .select("job_id")
      .eq("user_id", session.user.id);

    if (data) {
      setSavedJobIds(new Set(data.map(item => item.job_id)));
    }
  };

  const fetchJobs = async () => {
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to load jobs");
      return;
    }
    setJobs(data || []);
  };

  const filterJobs = () => {
    let filtered = jobs;

    if (searchTerm) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.required_skills.some((skill: string) => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (experienceFilter !== "all") {
      filtered = filtered.filter(job => job.experience_level === experienceFilter);
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter(job => job.job_type === typeFilter);
    }

    setFilteredJobs(filtered);
  };

  const toggleSaveJob = async (jobId: string) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    if (savedJobIds.has(jobId)) {
      const { error } = await supabase
        .from("saved_jobs")
        .delete()
        .eq("user_id", session.user.id)
        .eq("job_id", jobId);

      if (!error) {
        setSavedJobIds(prev => {
          const next = new Set(prev);
          next.delete(jobId);
          return next;
        });
        toast.success("Job removed from saved");
      }
    } else {
      const { error } = await supabase
        .from("saved_jobs")
        .insert({ user_id: session.user.id, job_id: jobId });

      if (!error) {
        setSavedJobIds(prev => new Set(prev).add(jobId));
        toast.success("Job saved!");
      }
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-glow via-background to-secondary-glow">
      <nav className="glass-card sticky top-0 z-50 mb-8">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl font-bold">CareerOS</h1>
            <div className="hidden md:flex gap-4">
              <NavLink to="/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Home className="w-4 h-4" />
                Dashboard
              </NavLink>
              <NavLink to="/jobs" className="flex items-center gap-2 text-foreground font-medium">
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

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Find Your Next Opportunity</h2>
          <p className="text-muted-foreground">Explore {filteredJobs.length} entry-level jobs matching your profile</p>
        </div>

        <Card className="glass-card mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search jobs, companies, or skills..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={experienceFilter} onValueChange={setExperienceFilter}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Experience</SelectItem>
                  <SelectItem value="Entry">Entry Level</SelectItem>
                  <SelectItem value="1-2 years">1-2 Years</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Full-time">Full-time</SelectItem>
                  <SelectItem value="Internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <Card key={job.id} className="glass-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-1">{job.title}</CardTitle>
                    <CardDescription className="font-medium">{job.company}</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaveJob(job.id)}
                    className={savedJobIds.has(job.id) ? "text-primary" : ""}
                  >
                    <Bookmark className="w-5 h-5" fill={savedJobIds.has(job.id) ? "currentColor" : "none"} />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {job.location || "Remote"}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {job.job_type}
                  </div>
                </div>
                <p className="text-sm">{job.description}</p>
                <div>
                  <p className="text-sm font-medium mb-2">Required Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {job.required_skills.slice(0, 4).map((skill: string) => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                    {job.required_skills.length > 4 && (
                      <Badge variant="outline">+{job.required_skills.length - 4} more</Badge>
                    )}
                  </div>
                </div>
                <Badge variant="outline">{job.experience_level}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <Card className="glass-card text-center py-12">
            <CardContent>
              <Briefcase className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg font-medium mb-2">No jobs found</p>
              <p className="text-muted-foreground">Try adjusting your filters or search term</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Jobs;