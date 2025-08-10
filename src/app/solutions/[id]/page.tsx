import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Calendar, User, Code, Tag, Clock, BookOpen, Trophy, Copy, ExternalLink } from "lucide-react";
import Link from "next/link";
import { 
  getSolutionById, 
  getProblemById, 
  getContestById 
} from "@/data/static-data";

// 代码复制功能组件
function CodeBlock({ code, language }: { code: string; language?: string }) {
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      // 这里可以添加toast提示
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between bg-muted px-4 py-2 border-b rounded-t-lg">
        <span className="text-sm font-medium text-muted-foreground">
          {language || '代码'}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={copyToClipboard}
          className="h-8 px-3"
        >
          <Copy className="h-4 w-4" />
        </Button>
      </div>
      <pre className="bg-muted p-4 rounded-b-lg overflow-x-auto">
        <code className="text-sm">{code}</code>
      </pre>
    </div>
  );
}

export default function SolutionDetailPage({ params }: { params: { id: string } }) {
  const solution = getSolutionById(params.id);
  
  if (!solution) {
    notFound();
  }

  const problem = getProblemById(solution.problemId);
  const contest = solution.contestId ? getContestById(solution.contestId) : null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary/10 via-background to-primary/5 border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-6">
            <Button asChild variant="ghost" size="sm">
              <Link href="/solutions">
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回题解列表
              </Link>
            </Button>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {/* Article Header */}
            <article className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                {solution.title}
              </h1>
              
              {/* Meta Information */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <time>{new Date(solution.createdAt).toLocaleDateString('zh-CN')}</time>
                </div>
                {solution.author && (
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>{solution.author}</span>
                  </div>
                )}
                {solution.language && (
                  <div className="flex items-center gap-1">
                    <Code className="h-4 w-4" />
                    <span>{solution.language}</span>
                  </div>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                {solution.tags?.map((tag, index) => (
                  <Badge key={index} variant="secondary">
                    <Tag className="mr-1 h-3 w-3" />
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Related Problem and Contest */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                {problem && (
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                    <Link 
                      href={`/problems/${problem.id}`}
                      className="text-primary hover:underline"
                    >
                      {problem.title}
                    </Link>
                  </div>
                )}
                {contest && (
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-muted-foreground" />
                    <Link 
                      href={`/contests/${contest.id}`}
                      className="text-primary hover:underline"
                    >
                      {contest.title}
                    </Link>
                  </div>
                )}
              </div>
            </article>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <article className="prose prose-lg max-w-none">
              {/* Solution Content */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>题解内容</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <div className="whitespace-pre-wrap leading-relaxed">
                      {solution.content}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Approach */}
              {solution.approach && (
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>解题思路</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none">
                      <div className="whitespace-pre-wrap leading-relaxed">
                        {solution.approach}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Code Implementation */}
              {solution.code && (
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>代码实现</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CodeBlock code={solution.code} language={solution.language} />
                  </CardContent>
                </Card>
              )}

              {/* Complexity Analysis */}
              {solution.complexity && (
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>复杂度分析</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none">
                      <div className="whitespace-pre-wrap leading-relaxed">
                        {solution.complexity}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Table of Contents */}
            <Card className="mb-6 sticky top-6">
              <CardHeader>
                <CardTitle className="text-lg">目录</CardTitle>
              </CardHeader>
              <CardContent>
                <nav className="space-y-2 text-sm">
                  <a href="#content" className="block text-muted-foreground hover:text-primary transition-colors">
                    题解内容
                  </a>
                  {solution.approach && (
                    <a href="#approach" className="block text-muted-foreground hover:text-primary transition-colors">
                      解题思路
                    </a>
                  )}
                  {solution.code && (
                    <a href="#code" className="block text-muted-foreground hover:text-primary transition-colors">
                      代码实现
                    </a>
                  )}
                  {solution.complexity && (
                    <a href="#complexity" className="block text-muted-foreground hover:text-primary transition-colors">
                      复杂度分析
                    </a>
                  )}
                </nav>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">快速操作</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {problem && (
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/problems/${problem.id}`}>
                      <BookOpen className="mr-2 h-4 w-4" />
                      查看原题
                    </Link>
                  </Button>
                )}
                {contest && (
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/contests/${contest.id}`}>
                      <Trophy className="mr-2 h-4 w-4" />
                      查看比赛
                    </Link>
                  </Button>
                )}
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/solutions?problem=${solution.problemId}`}>
                    <Code className="mr-2 h-4 w-4" />
                    相关题解
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Related Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">相关信息</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {solution.language && (
                  <div>
                    <div className="text-sm font-medium mb-1">编程语言</div>
                    <Badge variant="secondary">{solution.language}</Badge>
                  </div>
                )}
                
                {solution.complexity && (
                  <div>
                    <div className="text-sm font-medium mb-1">复杂度</div>
                    <div className="text-sm text-muted-foreground">
                      {solution.complexity}
                    </div>
                  </div>
                )}

                {solution.tags && solution.tags.length > 0 && (
                  <div>
                    <div className="text-sm font-medium mb-2">标签</div>
                    <div className="flex flex-wrap gap-1">
                      {solution.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}