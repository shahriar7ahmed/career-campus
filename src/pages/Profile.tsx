import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { X, Plus, User, LogOut, Briefcase, BookOpen, Home } from "lucide-react";
import { NavLink } from "@/components/NavLink";

const Profile = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [skillInput, setSkillInput] = useState("");
  const [roleInput, setRoleInput] = useState("");

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", session.user.id)
      .single();

    if (error) {
      toast.error("Failed to load profile");
      return;
    }
    setProfile(data);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const addSkill = () => {
    if (skillInput.trim() && profile) {
      const skills = [...(profile.skills || []), skillInput.trim()];
      setProfile({ ...profile, skills });
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    if (profile) {
      const skills = profile.skills.filter((s: string) => s !== skill);
      setProfile({ ...profile, skills });
    }
  };

  const addRole = () => {
    if (roleInput.trim() && profile) {
      const roles = [...(profile.target_roles || []), roleInput.trim()];
      setProfile({ ...profile, target_roles: roles });
      setRoleInput("");
    }
  };

  const removeRole = (role: string) => {
    if (profile) {
      const roles = profile.target_roles.filter((r: string) => r !== role);
      setProfile({ ...profile, target_roles: roles });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: profile.full_name,
          education_level: profile.education_level,
          experience_level: profile.experience_level,
          preferred_track: profile.preferred_track,
          target_roles: profile.target_roles,
          skills: profile.skills,
          cv_text: profile.cv_text,
          projects_experience: profile.projects_experience,
        })
        .eq("user_id", profile.user_id);

      if (error) throw error;
      toast.success("Profile updated successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  if (!profile) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;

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
              <NavLink to="/jobs" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Briefcase className="w-4 h-4" />
                Jobs
              </NavLink>
              <NavLink to="/resources" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <BookOpen className="w-4 h-4" />
                Resources
              </NavLink>
              <NavLink to="/profile" className="flex items-center gap-2 text-foreground font-medium">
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

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Your Profile</CardTitle>
            <CardDescription>Manage your career information and preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={profile.full_name}
                  onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="education">Education Level</Label>
                  <Select value={profile.education_level || ""} onValueChange={(v) => setProfile({ ...profile, education_level: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select education" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="High School">High School</SelectItem>
                      <SelectItem value="Bachelor's">Bachelor's</SelectItem>
                      <SelectItem value="Master's">Master's</SelectItem>
                      <SelectItem value="PhD">PhD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Experience Level</Label>
                  <Select value={profile.experience_level || ""} onValueChange={(v) => setProfile({ ...profile, experience_level: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select experience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Entry">Entry Level</SelectItem>
                      <SelectItem value="1-2 years">1-2 Years</SelectItem>
                      <SelectItem value="3-5 years">3-5 Years</SelectItem>
                      <SelectItem value="5+ years">5+ Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="track">Preferred Career Track</Label>
                <Select value={profile.preferred_track || ""} onValueChange={(v) => setProfile({ ...profile, preferred_track: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select track" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Software Development">Software Development</SelectItem>
                    <SelectItem value="Data Science">Data Science</SelectItem>
                    <SelectItem value="UI/UX Design">UI/UX Design</SelectItem>
                    <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
                    <SelectItem value="Product Management">Product Management</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Target Roles</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g., Frontend Developer"
                    value={roleInput}
                    onChange={(e) => setRoleInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addRole())}
                  />
                  <Button type="button" onClick={addRole} size="icon">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {(profile.target_roles || []).map((role: string) => (
                    <Badge key={role} variant="secondary" className="gap-1">
                      {role}
                      <X className="w-3 h-3 cursor-pointer" onClick={() => removeRole(role)} />
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Skills</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g., JavaScript"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                  />
                  <Button type="button" onClick={addSkill} size="icon">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {(profile.skills || []).map((skill: string) => (
                    <Badge key={skill} variant="secondary" className="gap-1">
                      {skill}
                      <X className="w-3 h-3 cursor-pointer" onClick={() => removeSkill(skill)} />
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="projects">Projects & Experience</Label>
                <Textarea
                  id="projects"
                  placeholder="Describe your projects and experience..."
                  value={profile.projects_experience || ""}
                  onChange={(e) => setProfile({ ...profile, projects_experience: e.target.value })}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cv">CV/Resume Text</Label>
                <Textarea
                  id="cv"
                  placeholder="Paste your CV text here for better job matching..."
                  value={profile.cv_text || ""}
                  onChange={(e) => setProfile({ ...profile, cv_text: e.target.value })}
                  rows={6}
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Saving..." : "Save Profile"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;