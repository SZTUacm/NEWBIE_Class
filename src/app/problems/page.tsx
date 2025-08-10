"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen, Search, Filter, Clock, Cpu, ArrowRight } from "lucide-react";
import Link from "next/link";
import { problems, tags, getProblemsByTag } from "@/data/static-data";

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

export default function ProblemsPage({
  searchParams
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const [filteredProblems, setFilteredProblems] = useState(problems);
  const [searchTerm, setSearchTerm] = useState(searchParams.search as string || "");
  const [selectedDifficulty, setSelectedDifficulty] = useState(searchParams.difficulty as string || "all");
  const [selectedTag, setSelectedTag] = useState(searchParams.tag as string || "all");

  useEffect(() => {
    let filtered = problems;

    // 搜索过滤
    if (searchTerm) {
      filtered = filtered.filter(problem => 
        problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        problem.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 难度过滤
    if (selectedDifficulty !== "all") {
      filtered = filtered.filter(problem => problem.difficulty === selectedDifficulty);
    }

    // 标签过滤
    if (selectedTag !== "all") {
      filtered = getProblemsByTag(selectedTag);
    }

    setFilteredProblems(filtered);
  }, [searchTerm, selectedDifficulty, selectedTag]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // 触发重新过滤
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <BookOpen className="h-8 w-8 text-primary" />
            <h1 className="text-3xl md:text-4xl font-bold">题库</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            浏览和搜索算法题目，提升编程能力和算法思维
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <div className="container mx-auto px-4 py-8">
        <Card className="mb-8">
          <CardContent className="pt-6">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="搜索题目标题或描述..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              
              {/* Difficulty Filter */}
              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="选择难度" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部难度</SelectItem>
                  <SelectItem value="EASY">简单</SelectItem>
                  <SelectItem value="MEDIUM">中等</SelectItem>
                  <SelectItem value="HARD">困难</SelectItem>
                </SelectContent>
              </Select>
              
              {/* Tag Filter */}
              <Select value={selectedTag} onValueChange={setSelectedTag}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="选择标签" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部标签</SelectItem>
                  {tags.map((tag) => (
                    <SelectItem key={tag.id} value={tag.name}>
                      {tag.name}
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

        {/* Problems Grid */}
        {filteredProblems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProblems.map((problem) => (
              <Card key={problem.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-lg line-clamp-2">{problem.title}</CardTitle>
                    {getDifficultyBadge(problem.difficulty)}
                  </div>
                  <CardDescription className="line-clamp-3">
                    {problem.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {problem.tagIds.slice(0, 3).map((tagId) => {
                        const tag = tags.find(t => t.id === tagId);
                        return tag ? (
                          <Badge key={tag.id} variant="secondary" className="text-xs">
                            {tag.name}
                          </Badge>
                        ) : null;
                      })}
                      {problem.tagIds.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{problem.tagIds.length - 3}
                        </Badge>
                      )}
                    </div>
                    
                    {/* Limits */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {problem.timeLimit}ms
                      </div>
                      <div className="flex items-center gap-1">
                        <Cpu className="h-3 w-3" />
                        {problem.memoryLimit}MB
                      </div>
                    </div>
                    
                    {/* View Button */}
                    <Button asChild className="w-full">
                      <Link href={`/problems/${problem.id}`}>
                        查看题目
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">暂无题目</h3>
              <p className="text-muted-foreground mb-4">
                没有找到符合条件的题目，请尝试调整搜索条件。
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm("");
                  setSelectedDifficulty("all");
                  setSelectedTag("all");
                }}
              >
                清除筛选条件
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}