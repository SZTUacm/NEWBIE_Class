"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Calendar, User, Code, Tag, Clock, ArrowRight, BookOpen, Trophy } from "lucide-react";
import Link from "next/link";
import { solutions, problems, contests, tags } from "@/data/static-data";

// Hexo风格的题解卡片组件
function SolutionCard({ solution }: { solution: typeof solutions[0] }) {
  const problem = problems.find(p => p.id === solution.problemId);
  const contest = solution.contestId ? contests.find(c => c.id === solution.contestId) : null;

  return (
    <article className="group border rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:border-primary/50 bg-card">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Calendar className="h-4 w-4" />
          <time>{new Date(solution.createdAt).toLocaleDateString('zh-CN')}</time>
          {solution.author && (
            <>
              <span>•</span>
              <User className="h-4 w-4" />
              <span>{solution.author}</span>
            </>
          )}
        </div>
        
        <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          <Link href={`/solutions/${solution.id}`} className="hover:text-primary">
            {solution.title}
          </Link>
        </h2>
        
        <div className="flex flex-wrap gap-2 mb-3">
          {solution.language && (
            <Badge variant="secondary" className="text-xs">
              <Code className="mr-1 h-3 w-3" />
              {solution.language}
            </Badge>
          )}
          {problem && (
            <Badge variant="outline" className="text-xs">
              <BookOpen className="mr-1 h-3 w-3" />
              {problem.title}
            </Badge>
          )}
          {contest && (
            <Badge variant="outline" className="text-xs">
              <Trophy className="mr-1 h-3 w-3" />
              {contest.title}
            </Badge>
          )}
        </div>
      </div>

      {/* Content Preview */}
      <div className="mb-4">
        <p className="text-muted-foreground line-clamp-3 leading-relaxed">
          {solution.content}
        </p>
      </div>

      {/* Tags */}
      {solution.tags && solution.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {solution.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              <Tag className="mr-1 h-3 w-3" />
              {tag}
            </Badge>
          ))}
          {solution.tags.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{solution.tags.length - 3}
            </Badge>
          )}
        </div>
      )}

      {/* Read More */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          {solution.complexity && (
            <span>复杂度: {solution.complexity}</span>
          )}
        </div>
        <Button asChild variant="ghost" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground">
          <Link href={`/solutions/${solution.id}`}>
            阅读全文
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </article>
  );
}

export default function SolutionsPage({
  searchParams
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const [filteredSolutions, setFilteredSolutions] = useState(solutions);
  const [searchTerm, setSearchTerm] = useState(searchParams.search as string || "");
  const [selectedLanguage, setSelectedLanguage] = useState(searchParams.language as string || "all");
  const [selectedProblem, setSelectedProblem] = useState(searchParams.problem as string || "all");
  const [selectedContest, setSelectedContest] = useState(searchParams.contest as string || "all");

  useEffect(() => {
    let filtered = solutions;

    // 搜索过滤
    if (searchTerm) {
      filtered = filtered.filter(solution => 
        solution.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        solution.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        solution.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // 语言过滤
    if (selectedLanguage !== "all") {
      filtered = filtered.filter(solution => solution.language === selectedLanguage);
    }

    // 题目过滤
    if (selectedProblem !== "all") {
      filtered = filtered.filter(solution => solution.problemId === selectedProblem);
    }

    // 比赛过滤
    if (selectedContest !== "all") {
      filtered = filtered.filter(solution => solution.contestId === selectedContest);
    }

    setFilteredSolutions(filtered);
  }, [searchTerm, selectedLanguage, selectedProblem, selectedContest]);

  // 获取所有可用的语言
  const languages = Array.from(new Set(solutions.map(s => s.language).filter(Boolean))) as string[];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // 触发重新过滤
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header - Hexo Style */}
      <header className="bg-gradient-to-r from-primary/10 via-background to-primary/5 border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              算法题解
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              精选的算法解题思路，详细的代码实现，助你深入理解算法本质
            </p>
          </div>
        </div>
      </header>

      {/* Search and Filters */}
      <div className="container mx-auto px-4 py-8">
        <Card className="mb-8">
          <CardContent className="pt-6">
            <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="搜索题解标题、内容或标签..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              
              {/* Language Filter */}
              <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                <SelectTrigger className="w-full lg:w-[160px]">
                  <SelectValue placeholder="编程语言" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部语言</SelectItem>
                  {languages.map((lang) => (
                    <SelectItem key={lang} value={lang}>
                      {lang}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              {/* Problem Filter */}
              <Select value={selectedProblem} onValueChange={setSelectedProblem}>
                <SelectTrigger className="w-full lg:w-[200px]">
                  <SelectValue placeholder="相关题目" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部题目</SelectItem>
                  {problems.map((problem) => (
                    <SelectItem key={problem.id} value={problem.id}>
                      {problem.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Contest Filter */}
              <Select value={selectedContest} onValueChange={setSelectedContest}>
                <SelectTrigger className="w-full lg:w-[160px]">
                  <SelectValue placeholder="相关比赛" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部比赛</SelectItem>
                  {contests.map((contest) => (
                    <SelectItem key={contest.id} value={contest.id}>
                      {contest.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              {/* Filter Button */}
              <Button type="submit">
                <Filter className="mr-2 h-4 w-4" />
                筛选
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-muted-foreground">
            共找到 <span className="font-semibold text-foreground">{filteredSolutions.length}</span> 篇题解
          </div>
          <div className="flex gap-2">
            {selectedLanguage !== "all" && (
              <Badge variant="secondary">{selectedLanguage}</Badge>
            )}
            {selectedProblem !== "all" && (
              <Badge variant="secondary">
                {problems.find(p => p.id === selectedProblem)?.title}
              </Badge>
            )}
            {selectedContest !== "all" && (
              <Badge variant="secondary">
                {contests.find(c => c.id === selectedContest)?.title}
              </Badge>
            )}
          </div>
        </div>

        {/* Solutions Grid */}
        {filteredSolutions.length > 0 ? (
          <div className="grid gap-6">
            {filteredSolutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-16">
              <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">暂无题解</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                没有找到符合条件的题解，请尝试调整搜索条件或筛选器。
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm("");
                  setSelectedLanguage("all");
                  setSelectedProblem("all");
                  setSelectedContest("all");
                }}
              >
                清除所有筛选条件
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}