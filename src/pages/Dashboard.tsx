import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Briefcase, 
  BookOpen, 
  Target, 
  TrendingUp,
  Star,
  Clock
} from "lucide-react";

const Dashboard = () => {
  const jobMatches = [
    {
      title: "Frontend Developer Intern",
      company: "TechCorp",
      score: 85,
      overlapSkills: ["React", "JavaScript", "HTML/CSS"],
      missingSkills: ["TypeScript", "Testing"],
    },
    {
      title: "Junior UX Designer",
      company: "DesignHub",
      score: 72,
      overlapSkills: ["Figma", "UI Design"],
      missingSkills: ["User Research", "Prototyping"],
    },
  ];

  const learningPath = [
    {
      title: "JavaScript Fundamentals",
      type: "strengthen",
      duration: "2h",
      progress: 60,
    },
    {
      title: "TypeScript Basics",
      type: "bridge",
      duration: "1.5h",
      progress: 0,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink/5 via-background to-blue/5 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="animate-fade-in">
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, <span className="gradient-text">Alex</span>
          </h1>
          <p className="text-muted-foreground">Here's your career dashboard</p>
        </div>

        {/* Profile Summary */}
        <Card className="glass-card rounded-3xl p-6 animate-slide-up">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Profile Summary</h2>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary" className="rounded-full">React</Badge>
                <Badge variant="secondary" className="rounded-full">JavaScript</Badge>
                <Badge variant="secondary" className="rounded-full">HTML/CSS</Badge>
                <Badge variant="secondary" className="rounded-full">Figma</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Frontend Development Track • Beginner Level</p>
            </div>
            <Button className="gradient-pink-blue border-0 hover:opacity-90 transition-opacity rounded-xl">
              Edit Profile
            </Button>
          </div>
        </Card>

        {/* Weekly Goal */}
        <Card className="glass-card rounded-3xl p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">This Week's Goal</h3>
              <p className="text-sm text-muted-foreground">Complete JavaScript loops tutorial</p>
            </div>
          </div>
          <Progress value={60} className="h-2 mb-2" />
          <p className="text-xs text-muted-foreground">1.2 / 2 hours completed</p>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Top Job Matches */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-primary" />
                Top Job Matches
              </h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>

            {jobMatches.map((job, index) => (
              <Card key={index} className="glass-card rounded-2xl p-5 hover:scale-[1.02] transition-transform">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.company}</p>
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    <span className="font-semibold text-primary">{job.score}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">Matching Skills:</p>
                    <div className="flex flex-wrap gap-1">
                      {job.overlapSkills.map((skill, i) => (
                        <Badge key={i} variant="secondary" className="text-xs rounded-full">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">Skills to Learn:</p>
                    <div className="flex flex-wrap gap-1">
                      {job.missingSkills.map((skill, i) => (
                        <Badge key={i} variant="outline" className="text-xs rounded-full">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <Button size="sm" variant="outline" className="w-full rounded-xl">
                  View Details
                </Button>
              </Card>
            ))}
          </div>

          {/* Learning Path */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-secondary" />
                Your Learning Path
              </h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>

            {learningPath.map((item, index) => (
              <Card key={index} className="glass-card rounded-2xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{item.title}</h3>
                      <Badge 
                        variant={item.type === "strengthen" ? "default" : "secondary"}
                        className="text-xs rounded-full"
                      >
                        {item.type === "strengthen" ? "Strengthen" : "Bridge Gap"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{item.duration}</span>
                    </div>
                  </div>
                </div>

                <Progress value={item.progress} className="h-2 mb-2" />
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">{item.progress}% Complete</p>
                  <Button size="sm" className="rounded-xl">
                    {item.progress > 0 ? "Continue" : "Start"}
                  </Button>
                </div>
              </Card>
            ))}

            <Card className="glass-card rounded-2xl p-5 border-2 border-dashed">
              <div className="text-center">
                <TrendingUp className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground mb-3">
                  Complete current courses to unlock more recommendations
                </p>
                <Button variant="outline" size="sm" className="rounded-xl">
                  Explore Resources
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
