import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, Users, ArrowRight } from "lucide-react";

export default function WorkspaceSelectionPage() {
  const [workspaceName, setWorkspaceName] = useState("");
  const [workspaceCode, setWorkspaceCode] = useState("");
  const navigate = useNavigate();

  const handleCreateWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating workspace:", workspaceName);
    navigate("/app");
  };

  const handleJoinWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Joining workspace with code:", workspaceCode);
    navigate("/app");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <div className="mb-8 flex items-center gap-2 font-bold text-lg tracking-tight text-foreground">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold">
          F
        </div>
        FlowSync AI
      </div>

      {/* Main Container */}
      <div className="w-full max-w-lg space-y-6">
        <div className="glass rounded-2xl border border-border/50 overflow-hidden">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 border-b border-border/50">
            <h1 className="text-2xl font-bold text-foreground">Welcome to FlowSync</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Choose how you'd like to get started
            </p>
          </div>

          <Tabs defaultValue="create" className="w-full">
            <div className="px-8 pt-6">
              <TabsList className="grid w-full grid-cols-2 bg-card/50 border border-border/50">
                <TabsTrigger 
                  value="create" 
                  className="flex items-center gap-2 text-foreground data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
                >
                  <PlusCircle className="h-4 w-4" />
                  <span className="hidden sm:inline">Create</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="join" 
                  className="flex items-center gap-2 text-foreground data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
                >
                  <Users className="h-4 w-4" />
                  <span className="hidden sm:inline">Join</span>
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="create" className="px-8 pt-6 pb-8">
              <form onSubmit={handleCreateWorkspace} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="workspaceName" className="text-foreground font-medium">
                    Workspace Name
                  </Label>
                  <Input
                    id="workspaceName"
                    placeholder="e.g., Engineering Team, Product..."
                    required
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    className="bg-card/50 border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:ring-primary/30"
                  />
                </div>
                <p className="text-xs text-muted-foreground pt-2 leading-relaxed">
                  Creating a workspace allows you to invite team members and manage projects together.
                </p>
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold group mt-6"
                >
                  Create Workspace
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="join" className="px-8 pt-6 pb-8">
              <form onSubmit={handleJoinWorkspace} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="workspaceCode" className="text-foreground font-medium">
                    Workspace Code
                  </Label>
                  <Input
                    id="workspaceCode"
                    placeholder="Enter 6-character code"
                    required
                    maxLength={6}
                    className="text-center text-lg tracking-widest font-mono bg-card/50 border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:ring-primary/30 uppercase"
                    value={workspaceCode}
                    onChange={(e) => setWorkspaceCode(e.target.value.toUpperCase())}
                  />
                </div>
                <p className="text-xs text-muted-foreground pt-2 leading-relaxed">
                  Ask your workspace admin for the invitation code to join their team.
                </p>
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold group mt-6"
                >
                  Join Workspace
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer Help Text */}
        <div className="text-center text-xs text-muted-foreground">
          Need help?{" "}
          <span className="text-primary cursor-pointer hover:text-primary/80 transition-colors">
            Contact support
          </span>
        </div>
      </div>
    </div>
  );
}
