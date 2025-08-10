import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Clock, Cpu, BookOpen, Code, Tag, Calendar, User } from "lucide-react";
import Link from "next/link";
import { 
  getProblemById, 
  getSolutionsByProblemId, 
  getTagById,
  getContestById 
} from "@/data/static-data";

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

export default function ProblemDetailPage({ params }: { params: { id: string } }) {
  const problem = getProblemById(params.id);
  
  if (!problem) {
    notFound();
  }

  const solutions = getSolutionsByProblemId(params.id);
  const problemTags = problem.tagIds.map(id => getTagById(id)).filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Button asChild variant="ghost" size="sm">
              <Link href="/problems">
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回题库
              </Link>
            </Button>
          </div>
          <div className="flex items-start justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <BookOpen className="h-8 w-8 text-primary" />
                <h1 className="text-3xl md:text-4xl font-bold">{problem.title}</h1>
                {getDifficultyBadge(problem.difficulty)}
              </div>
              <div className="flex flex-wrap gap-2">
                {problemTags.map((tag) => (
                  <Badge key={tag?.id} variant="outline">
                    <Tag className="mr-1 h-3 w-3" />
                    {tag?.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Problem Description */}
            <Card>
              <CardHeader>
                <CardTitle>题目描述</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  <p className="whitespace-pre-wrap">{problem.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Input/Output Specifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">输入格式</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <p className="whitespace-pre-wrap text-sm">{problem.inputDesc || "详见题目描述"}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">输出格式</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <p className="whitespace-pre-wrap text-sm">{problem.outputDesc || "详见题目描述"}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sample Input/Output */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">样例输入</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="bg-muted p-4 rounded text-sm overflow-x-auto">
                    <code>{problem.sampleInput || "暂无样例输入"}</code>
                  </pre>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">样例输出</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="bg-muted p-4 rounded text-sm overflow-x-auto">
                    <code>{problem.sampleOutput || "暂无样例输出"}</code>
                  </pre>
                </CardContent>
              </Card>
            </div>

            {/* Related Solutions */}
            {solutions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    相关题解
                  </CardTitle>
                  <CardDescription>
                    查看本题的解题思路和代码实现
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {solutions.map((solution) => (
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
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          {solution.language && (
                            <div className="flex items-center gap-1">
                              <Code className="h-3 w-3" />
                              {solution.language}
                            </div>
                          )}
                          {solution.author && (
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {solution.author}
                            </div>
                          )}
                          {solution.createdAt && (
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(solution.createdAt).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Problem Info Card */}
            <Card>
              <CardHeader>
                <CardTitle>题目信息</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">时间限制：</span>
                  </div>
                  <div className="text-sm font-medium pl-6">
                    {problem.timeLimit} ms
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Cpu className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">内存限制：</span>
                  </div>
                  <div className="text-sm font-medium pl-6">
                    {problem.memoryLimit} MB
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Tag className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">难度：</span>
                  </div>
                  <div className="pl-6">
                    {getDifficultyBadge(problem.difficulty)}
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <span className="text-sm font-medium">标签</span>
                  <div className="flex flex-wrap gap-1">
                    {problemTags.map((tag) => (
                      <Badge key={tag?.id} variant="secondary" className="text-xs">
                        {tag?.name}
                      </Badge>
                    ))}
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
                  <Link href={`/solutions?problem=${problem.id}`}>
                    查看本题题解
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/problems">
                    浏览更多题目
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Related Problems */}
            <Card>
              <CardHeader>
                <CardTitle>相关题目</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {problemTags.slice(0, 2).map((tag) => (
                    <div key={tag?.id} className="text-sm">
                      <span className="text-muted-foreground">更多{tag?.name}题目：</span>
                      <Link 
                        href={`/problems?tag=${tag?.name}`} 
                        className="text-primary hover:underline ml-1"
                      >
                        查看
                      </Link>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}