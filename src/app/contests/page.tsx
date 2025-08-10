import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Trophy, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import { contests } from "@/data/static-data";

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

export default function ContestsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Trophy className="h-8 w-8 text-primary" />
            <h1 className="text-3xl md:text-4xl font-bold">训练比赛</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            查看所有训练比赛信息，包括比赛题目、时间安排和成绩统计
          </p>
        </div>
      </section>

      {/* Contests List */}
      <div className="container mx-auto px-4 py-8">
        {contests.length > 0 ? (
          <div className="grid gap-6">
            {contests.map((contest) => (
              <Card key={contest.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-xl">{contest.title}</CardTitle>
                      <div className="flex items-center gap-2">
                        {getContestStatusBadge(contest.status)}
                      </div>
                    </div>
                    <Button asChild variant="outline">
                      <Link href={`/contests/${contest.id}`}>
                        查看详情
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <CardDescription className="text-base">
                    {contest.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">开始时间：</span>
                      <span className="font-medium">{formatDateTime(contest.startTime)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">结束时间：</span>
                      <span className="font-medium">{formatDateTime(contest.endTime)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">题目数量：</span>
                      <span className="font-medium">{contest.problemCount} 题</span>
                    </div>
                  </div>
                  
                  {/* 比赛进度条 */}
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-muted-foreground mb-2">
                      <span>比赛进度</span>
                      <span>
                        {contest.status === 'UPCOMING' && '未开始'}
                        {contest.status === 'ONGOING' && '进行中'}
                        {contest.status === 'FINISHED' && '已结束'}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          contest.status === 'UPCOMING' ? 'bg-secondary' :
                          contest.status === 'ONGOING' ? 'bg-primary' :
                          'bg-muted-foreground'
                        }`}
                        style={{
                          width: contest.status === 'UPCOMING' ? '0%' :
                                 contest.status === 'ONGOING' ? '60%' :
                                 '100%'
                        }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">暂无比赛</h3>
              <p className="text-muted-foreground">
                目前还没有安排任何训练比赛，请稍后再来查看。
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}