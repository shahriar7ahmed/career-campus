import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { BookOpen, ExternalLink, Clock, DollarSign, Search, Bookmark, LogOut, User, Briefcase, Home } from "lucide-react";
import { NavLink } from "@/components/NavLink";

const Resources = () => {
  const navigate = useNavigate();
  const [resources, setResources] = useState<any[]>([]);
  const [filteredResources, setFilteredResources] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [costFilter, setCostFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const [savedResourceIds, setSavedResourceIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    checkUser();
    fetchResources();
  }, []);

  useEffect(() => {
    filterResources();
  }, [searchTerm, costFilter, levelFilter, resources]);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
      return;
    }

    const { data } = await supabase
      .from("saved_resources")
      .select("resource_id")
      .eq("user_id", session.user.id);

    if (data) {
      setSavedResourceIds(new Set(data.map(item => item.resource_id)));
    }
  };

  const fetchResources = async () => {
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to load resources");
      return;
    }
    setResources(data || []);
  };

  const filterResources = () => {
    let filtered = resources;

    if (searchTerm) {
      filtered = filtered.filter(resource =>
        resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.platform?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.related_skills.some((skill: string) => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (costFilter !== "all") {
      filtered = filtered.filter(resource => resource.cost_type === costFilter);
    }

    if (levelFilter !== "all") {
      filtered = filtered.filter(resource => resource.level === levelFilter);
    }

    setFilteredResources(filtered);
  };

  const toggleSaveResource = async (resourceId: string) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    if (savedResourceIds.has(resourceId)) {
      const { error } = await supabase
        .from("saved_resources")
        .delete()
        .eq("user_id", session.user.id)
        .eq("resource_id", resourceId);

      if (!error) {
        setSavedResourceIds(prev => {
          const next = new Set(prev);
          next.delete(resourceId);
          return next;
        });
        toast.success("Resource removed from saved");
      }
    } else {
      const { error } = await supabase
        .from("saved_resources")
        .insert({ user_id: session.user.id, resource_id: resourceId });

      if (!error) {
        setSavedResourceIds(prev => new Set(prev).add(resourceId));
        toast.success("Resource saved!");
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
              <NavLink to="/jobs" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Briefcase className="w-4 h-4" />
                Jobs
              </NavLink>
              <NavLink to="/resources" className="flex items-center gap-2 text-foreground font-medium">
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
          <h2 className="text-3xl font-bold mb-2">Learning Resources</h2>
          <p className="text-muted-foreground">Discover {filteredResources.length} curated learning resources</p>
        </div>

        <Card className="glass-card mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search resources or skills..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={costFilter} onValueChange={setCostFilter}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Costs</SelectItem>
                  <SelectItem value="Free">Free</SelectItem>
                  <SelectItem value="Paid">Paid</SelectItem>
                </SelectContent>
              </Select>
              <Select value={levelFilter} onValueChange={setLevelFilter}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <Card key={resource.id} className="glass-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-1">{resource.title}</CardTitle>
                    <CardDescription className="font-medium">{resource.platform}</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaveResource(resource.id)}
                    className={savedResourceIds.has(resource.id) ? "text-primary" : ""}
                  >
                    <Bookmark className="w-5 h-5" fill={savedResourceIds.has(resource.id) ? "currentColor" : "none"} />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm">{resource.description}</p>
                <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    {resource.cost_type}
                  </div>
                  {resource.duration_hours && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {resource.duration_hours}h
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Skills Covered:</p>
                  <div className="flex flex-wrap gap-2">
                    {resource.related_skills.slice(0, 3).map((skill: string) => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                    {resource.related_skills.length > 3 && (
                      <Badge variant="outline">+{resource.related_skills.length - 3} more</Badge>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <Badge variant="outline">{resource.level}</Badge>
                  {resource.url && (
                    <Button size="sm" variant="ghost" asChild>
                      <a href={resource.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <Card className="glass-card text-center py-12">
            <CardContent>
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg font-medium mb-2">No resources found</p>
              <p className="text-muted-foreground">Try adjusting your filters or search term</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Resources;