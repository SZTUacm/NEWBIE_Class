import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Trophy, BookOpen, Code, Users } from "lucide-react";
import Link from "next/link";
import { contests, problems, solutions, tags, getContestById, getProblemById } from "@/data/static-data";

// 获取最近的比赛
function getRecentContests() {
  return contests.slice(0, 3);
}

// 获取热门题目
function getPopularProblems() {
  return problems.slice(0, 4);
}

// 获取最新题解
function getRecentSolutions() {
  return solutions.slice(0, 3);
}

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

export default function HomePage() {
  const [contestsData, problemsData, solutionsData] = [
    getRecentContests(),
    getPopularProblems(),
    getRecentSolutions()
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-primary/5 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            ACM集训队训练平台
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            专为ACM集训队新生设计的训练比赛展示和题解集合平台，助力算法学习和竞赛训练
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contests">
                <Trophy className="mr-2 h-5 w-5" />
                查看比赛
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/problems">
                <BookOpen className="mr-2 h-5 w-5" />
                浏览题库
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center space-y-2">
              <Trophy className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold">{contests.length}</div>
              <div className="text-muted-foreground">场训练比赛</div>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <BookOpen className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold">{problems.length}</div>
              <div className="text-muted-foreground">道练习题目</div>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <Code className="h-8 w-8 text-primary" />
              <div className="text-3xl font-bold">{solutions.length}</div>
              <div className="text-muted-foreground">篇精选题解</div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Contests */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  最近比赛
                </CardTitle>
                <CardDescription>最新的训练比赛信息</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {contestsData.length > 0 ? contestsData.map((contest) => (
                  <div key={contest.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-sm">{contest.title}</h3>
                      {getContestStatusBadge(contest.status)}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(contest.startTime).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {contest.problemCount} 题
                      </div>
                    </div>
                    <Button asChild variant="outline" size="sm" className="w-full">
                      <Link href={`/contests/${contest.id}`}>查看详情</Link>
                    </Button>
                  </div>
                )) : (
                  <div className="text-center text-muted-foreground py-8">
                    暂无比赛信息
                  </div>
                )}
                <Button asChild variant="outline" className="w-full">
                  <Link href="/contests">查看全部比赛</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Popular Problems */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  热门题目
                </CardTitle>
                <CardDescription>推荐的练习题目</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {problemsData.length > 0 ? problemsData.map((problem) => (
                  <div key={problem.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-sm line-clamp-1">{problem.title}</h3>
                      {getDifficultyBadge(problem.difficulty)}
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {problem.tagIds.slice(0, 2).map((tagId) => {
                        const tag = tags.find(t => t.id === tagId);
                        return tag ? (
                          <Badge key={tag.id} variant="secondary" className="text-xs">
                            {tag.name}
                          </Badge>
                        ) : null;
                      })}
                    </div>
                    <Button asChild variant="outline" size="sm" className="w-full">
                      <Link href={`/problems/${problem.id}`}>查看题目</Link>
                    </Button>
                  </div>
                )) : (
                  <div className="text-center text-muted-foreground py-8">
                    暂无题目信息
                  </div>
                )}
                <Button asChild variant="outline" className="w-full">
                  <Link href="/problems">浏览全部题目</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recent Solutions */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  最新题解
                </CardTitle>
                <CardDescription>精选的解题思路和代码</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {solutionsData.length > 0 ? solutionsData.map((solution) => {
                  const problem = getProblemById(solution.problemId);
                  return (
                    <div key={solution.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                      <h3 className="font-semibold text-sm mb-2 line-clamp-1">{solution.title}</h3>
                      <div className="text-xs text-muted-foreground mb-2">
                        <p className="line-clamp-2">{solution.content.substring(0, 80)}...</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <span>题目: {problem?.title}</span>
                        {solution.contestId && (
                          <span>• 比赛: {getContestById(solution.contestId)?.title}</span>
                        )}
                      </div>
                      <Button asChild variant="outline" size="sm" className="w-full">
                        <Link href={`/solutions/${solution.id}`}>阅读题解</Link>
                      </Button>
                    </div>
                  );
                }) : (
                  <div className="text-center text-muted-foreground py-8">
                    暂无题解信息
                  </div>
                )}
                <Button asChild variant="outline" className="w-full">
                  <Link href="/solutions">查看全部题解</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}