import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Trophy, Users, ArrowLeft, BookOpen, ExternalLink } from "lucide-react";
import Link from "next/link";
import { 
  getContestById, 
  getProblemsByContestId, 
  getSolutionsByContestId, 
  getProblemById,
  getSolutionById 
} from "@/data/static-data";

// 获取比赛状态标签
function getContestStatusBadge(status: string) {
  const statusConfig = {
    UPCOMING: { label: "即将开始", variant: "secondary" as const },
    ONGOING: { label: "进行中", variant: "default" as const },
    FINISHED: { label: "已结束", variant: "outline" as const }
  };
  
  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.UPCOMING;
  return <Badge variant={config.variant}>{config.label}</Badge>;
}

// 获取难度标签
function getDifficultyBadge(difficulty: string) {
  const difficultyConfig = {
    EASY: { label: "简单", variant: "secondary" as const },
    MEDIUM: { label: "中等", variant: "default" as const },
    HARD: { label: "困难", variant: "destructive" as const }
  };
  
  const config = difficultyConfig[difficulty as keyof typeof difficultyConfig] || difficultyConfig.MEDIUM;
  return <Badge variant={config.variant}>{config.label}</Badge>;
}

// 格式化日期时间
function formatDateTime(dateString: string) {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(dateString));
}

// 计算比赛持续时间
function getDuration(startTime: string, endTime: string) {
  const diff = new Date(endTime).getTime() - new Date(startTime).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}小时${minutes}分钟`;
}

export default function ContestDetailPage({ params }: { params: { id: string } }) {
  const contest = getContestById(params.id);
  
  if (!contest) {
    notFound();
  }

  const contestProblems = getProblemsByContestId(params.id);
  const contestSolutions = getSolutionsByContestId(params.id);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Button asChild variant="ghost" size="sm">
              <Link href="/contests">
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回比赛列表
              </Link>
            </Button>
          </div>
          <div className="flex items-start justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Trophy className="h-8 w-8 text-primary" />
                <h1 className="text-3xl md:text-4xl font-bold">{contest.title}</h1>
                {getContestStatusBadge(contest.status)}
              </div>
              <p className="text-muted-foreground text-lg max-w-3xl">
                {contest.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contest Info */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Problems Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  比赛题目
                </CardTitle>
                <CardDescription>
                  本场比赛包含 {contestProblems.length} 道题目
                </CardDescription>
              </CardHeader>
              <CardContent>
                {contestProblems.length > 0 ? (
                  <div className="space-y-4">
                    {contestProblems.map((cp) => {
                      if (!cp.problem) return null;
                      return (
                        <div key={`${cp.contestId}-${cp.problemId}`} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <Badge variant="outline" className="text-sm">
                                {cp.problemIndex}
                              </Badge>
                              <h3 className="font-semibold">{cp.problem.title}</h3>
                              {getDifficultyBadge(cp.problem.difficulty)}
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary">{cp.points}分</Badge>
                              <Button asChild variant="outline" size="sm">
                                <Link href={`/problems/${cp.problem.id}`}>
                                  查看题目
                                </Link>
                              </Button>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                            <div>时间限制: {cp.problem.timeLimit}ms</div>
                            <div>内存限制: {cp.problem.memoryLimit}MB</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    本场比赛暂无题目
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Solutions Section */}
            {contestSolutions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>相关题解</CardTitle>
                  <CardDescription>
                    本场比赛题目的精选题解
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {contestSolutions.map((solution) => {
                      const problem = getProblemById(solution.problemId);
                      return (
                        <div key={solution.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold">{solution.title}</h3>
                            <Button asChild variant="outline" size="sm">
                              <Link href={`/solutions/${solution.id}`}>
                                查看题解
                              </Link>
                            </Button>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                            {solution.content}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>题目: {problem?.title}</span>
                            {solution.language && (
                              <span>• 语言: {solution.language}</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <Button asChild variant="outline" className="w-full mt-4">
                    <Link href={`/solutions?contest=${contest.id}`}>
                      查看全部题解
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contest Info Card */}
            <Card>
              <CardHeader>
                <CardTitle>比赛信息</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">开始时间：</span>
                  </div>
                  <div className="text-sm font-medium pl-6">
                    {formatDateTime(contest.startTime)}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">结束时间：</span>
                  </div>
                  <div className="text-sm font-medium pl-6">
                    {formatDateTime(contest.endTime)}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">持续时间：</span>
                  </div>
                  <div className="text-sm font-medium pl-6">
                    {getDuration(contest.startTime, contest.endTime)}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">题目数量：</span>
                  </div>
                  <div className="text-sm font-medium pl-6">
                    {contestProblems.length} 题
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>快速操作</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/problems?contest=${contest.id}`}>
                    浏览比赛题目
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/solutions?contest=${contest.id}`}>
                    查看比赛题解
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}