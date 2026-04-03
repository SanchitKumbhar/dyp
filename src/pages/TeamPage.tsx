import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, CheckCircle, Mail, UserPlus, Shield, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Mock data
const currentWorkspace = {
  name: "Engineering Team",
  code: "XT72BQ"
};

const initialMembers = [
  { id: 1, name: "Sanchit", email: "sanchit@example.com", role: "Admin", status: "Active" },
  { id: 2, name: "Alice Smith", email: "alice@example.com", role: "Member", status: "Active" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Member", status: "Pending" }
];

export default function TeamPage() {
  const [members, setMembers] = useState(initialMembers);
  const [inviteEmail, setInviteEmail] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentWorkspace.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (inviteEmail) {
      setMembers([...members, { 
        id: Date.now(), 
        name: inviteEmail.split('@')[0], 
        email: inviteEmail, 
        role: "Member", 
        status: "Pending" 
      }]);
      setInviteEmail("");
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground tracking-tight flex items-center gap-2">
          <Users className="w-8 h-8 text-primary" />
          Team Management
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage your workspace members and invitations
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Workspace Code Card */}
        <Card className="glass border-border/50">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Workspace Access
            </CardTitle>
            <CardDescription>
              Share this code with your team to let them join "{currentWorkspace.name}"
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 bg-card/50 p-4 rounded-xl border border-border/50 hover:border-primary/30 transition-colors">
              <div className="flex-1">
                <p className="text-xs font-medium text-muted-foreground mb-2">Workspace Code</p>
                <p className="text-2xl font-mono tracking-widest font-bold text-primary">{currentWorkspace.code}</p>
              </div>
              <Button 
                variant="outline" 
                size="icon" 
                onClick={handleCopyCode}
                title="Copy Code"
                className="border-border/50 hover:border-primary/50 hover:bg-primary/10"
              >
                {copied ? (
                  <CheckCircle className="h-4 w-4 text-success" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Users can join by entering this code on the workspace selection screen when logging in.
            </p>
          </CardContent>
        </Card>

        {/* Invite Card */}
        <Card className="glass border-border/50">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-primary" />
              Invite Members
            </CardTitle>
            <CardDescription>
              Send an email invitation directly to a team member
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleInvite} className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input 
                  placeholder="Email address" 
                  className="pl-9 bg-card/50 border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:ring-primary/30"
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
              </div>
              <Button type="submit" className="bg-primary hover:bg-primary/90">
                <UserPlus className="w-4 h-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Members List Card */}
      <Card className="glass border-border/50">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Team Members</CardTitle>
              <CardDescription>
                People with access to this workspace
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/30">
              {members.length} member{members.length !== 1 ? 's' : ''}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border/50 divide-y divide-border/50 overflow-hidden">
            {members.length === 0 ? (
              <div className="p-8 text-center">
                <Users className="w-8 h-8 mx-auto text-muted-foreground mb-2 opacity-50" />
                <p className="text-muted-foreground text-sm">No members yet. Invite someone to get started!</p>
              </div>
            ) : (
              members.map((member, index) => (
                <div 
                  key={member.id} 
                  className="flex items-center justify-between p-4 bg-card/30 hover:bg-card/50 transition-colors"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar className="h-10 w-10 flex-shrink-0">
                      <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${member.name}`} />
                      <AvatarFallback>{member.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{member.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                    <Badge 
                      variant={member.status === "Active" ? "default" : "secondary"}
                      className={member.status === "Active" ? "bg-primary/20 text-primary border-primary/30" : "bg-muted/50 text-muted-foreground border-border/50"}
                    >
                      {member.status}
                    </Badge>
                    <span className="text-xs font-medium text-muted-foreground w-16 text-right">
                      {member.role}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
