import { db } from '../src/lib/db';

async function main() {
  // 创建标签
  const tags = await Promise.all([
    db.tag.create({
      data: {
        name: '数组',
        description: '数组相关题目',
        color: 'blue'
      }
    }),
    db.tag.create({
      data: {
        name: '字符串',
        description: '字符串处理题目',
        color: 'green'
      }
    }),
    db.tag.create({
      data: {
        name: '动态规划',
        description: '动态规划算法题目',
        color: 'purple'
      }
    }),
    db.tag.create({
      data: {
        name: '图论',
        description: '图论算法题目',
        color: 'orange'
      }
    }),
    db.tag.create({
      data: {
        name: '排序',
        description: '排序算法题目',
        color: 'red'
      }
    })
  ]);

  // 创建题目
  const problems = await Promise.all([
    db.problem.create({
      data: {
        title: '两数之和',
        description: '给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出和为目标值 target 的那两个整数，并返回它们的数组下标。',
        difficulty: 'EASY',
        timeLimit: 1000,
        memoryLimit: 256,
        inputDesc: '第一行包含两个整数 n 和 target，表示数组长度和目标值。第二行包含 n 个整数，表示数组元素。',
        outputDesc: '输出两个整数，表示满足条件的两个下标，按下标从小到大输出。',
        sampleInput: '4 9\n2 7 11 15',
        sampleOutput: '0 1',
        tags: {
          create: [
            { tagId: tags[0].id },
            { tagId: tags[4].id }
          ]
        }
      }
    }),
    db.problem.create({
      data: {
        title: '最长上升子序列',
        description: '给定一个无序的整数数组，找到其中最长上升子序列的长度。',
        difficulty: 'MEDIUM',
        timeLimit: 1000,
        memoryLimit: 256,
        inputDesc: '第一行包含一个整数 n，表示数组长度。第二行包含 n 个整数，表示数组元素。',
        outputDesc: '输出一个整数，表示最长上升子序列的长度。',
        sampleInput: '6\n10 9 2 5 3 7 101 18',
        sampleOutput: '4',
        tags: {
          create: [
            { tagId: tags[0].id },
            { tagId: tags[2].id }
          ]
        }
      }
    }),
    db.problem.create({
      data: {
        title: '最短路径',
        description: '给定一个带权有向图，求从起点到终点的最短路径长度。',
        difficulty: 'HARD',
        timeLimit: 2000,
        memoryLimit: 512,
        inputDesc: '第一行包含三个整数 n, m, s，分别表示节点数、边数和起点。接下来 m 行，每行包含三个整数 u, v, w，表示从 u 到 v 有一条权值为 w 的边。',
        outputDesc: '输出从起点到所有其他节点的最短距离，如果不可达则输出 -1。',
        sampleInput: '3 3 1\n1 2 2\n1 3 4\n2 3 1',
        sampleOutput: '0 2 3',
        tags: {
          create: [
            { tagId: tags[3].id }
          ]
        }
      }
    }),
    db.problem.create({
      data: {
        title: '字符串匹配',
        description: '给定两个字符串 text 和 pattern，找出 pattern 在 text 中所有出现的位置。',
        difficulty: 'MEDIUM',
        timeLimit: 1000,
        memoryLimit: 256,
        inputDesc: '输入两行，第一行是字符串 text，第二行是字符串 pattern。',
        outputDesc: '输出 pattern 在 text 中所有出现的位置，从小到大输出。',
        sampleInput: 'abababab\naba',
        sampleOutput: '0 2 4',
        tags: {
          create: [
            { tagId: tags[1].id }
          ]
        }
      }
    })
  ]);

  // 创建比赛
  const contests = await Promise.all([
    db.contest.create({
      data: {
        title: '新生训练赛 #1',
        description: '为新生准备的第一场训练赛，包含基础算法题目。',
        startTime: new Date('2024-01-15T14:00:00'),
        endTime: new Date('2024-01-15T17:00:00'),
        status: 'FINISHED'
      }
    }),
    db.contest.create({
      data: {
        title: '新生训练赛 #2',
        description: '第二场训练赛，难度略有提升。',
        startTime: new Date('2024-01-22T14:00:00'),
        endTime: new Date('2024-01-22T17:00:00'),
        status: 'FINISHED'
      }
    }),
    db.contest.create({
      data: {
        title: '新生训练赛 #3',
        description: '最新训练赛，涵盖多种算法类型。',
        startTime: new Date('2024-02-01T14:00:00'),
        endTime: new Date('2024-02-01T17:00:00'),
        status: 'UPCOMING'
      }
    })
  ]);

  // 创建比赛题目关联
  await Promise.all([
    db.contestProblem.create({
      data: {
        contestId: contests[0].id,
        problemId: problems[0].id,
        problemIndex: 'A',
        points: 100
      }
    }),
    db.contestProblem.create({
      data: {
        contestId: contests[0].id,
        problemId: problems[1].id,
        problemIndex: 'B',
        points: 150
      }
    }),
    db.contestProblem.create({
      data: {
        contestId: contests[1].id,
        problemId: problems[1].id,
        problemIndex: 'A',
        points: 100
      }
    }),
    db.contestProblem.create({
      data: {
        contestId: contests[1].id,
        problemId: problems[2].id,
        problemIndex: 'B',
        points: 200
      }
    }),
    db.contestProblem.create({
      data: {
        contestId: contests[2].id,
        problemId: problems[0].id,
        problemIndex: 'A',
        points: 100
      }
    }),
    db.contestProblem.create({
      data: {
        contestId: contests[2].id,
        problemId: problems[3].id,
        problemIndex: 'B',
        points: 150
      }
    })
  ]);

  // 创建题解
  await Promise.all([
    db.solution.create({
      data: {
        title: '两数之和 - 哈希表解法',
        content: '这道题可以使用哈希表来优化时间复杂度。我们遍历数组，对于每个元素，检查目标值减去当前元素是否在哈希表中。如果在，就返回结果；如果不在，就将当前元素加入哈希表。',
        language: 'JavaScript',
        code: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
        approach: '使用哈希表存储已经遍历过的元素，这样可以在O(1)时间内查找 complement 是否存在。时间复杂度O(n)，空间复杂度O(n)。',
        complexity: '时间复杂度：O(n)，空间复杂度：O(n)',
        problemId: problems[0].id,
        contestId: contests[0].id
      }
    }),
    db.solution.create({
      data: {
        title: '最长上升子序列 - 动态规划解法',
        content: '使用动态规划来解决最长上升子序列问题。定义dp[i]表示以第i个元素结尾的最长上升子序列的长度。',
        language: 'Python',
        code: `def lengthOfLIS(nums):
    if not nums:
        return 0
    dp = [1] * len(nums)
    for i in range(1, len(nums)):
        for j in range(i):
            if nums[i] > nums[j]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
        approach: '动态规划：对于每个位置i，检查所有在i之前的元素j，如果nums[i] > nums[j]，则dp[i]可以更新为dp[j] + 1的最大值。',
        complexity: '时间复杂度：O(n²)，空间复杂度：O(n)',
        problemId: problems[1].id,
        contestId: contests[1].id
      }
    }),
    db.solution.create({
      data: {
        title: '最短路径 - Dijkstra算法',
        content: '使用Dijkstra算法求解单源最短路径问题。该算法适用于边权非负的图。',
        language: 'C++',
        code: `#include <iostream>
#include <vector>
#include <queue>
#include <climits>
using namespace std;

vector<int> dijkstra(vector<vector<pair<int, int>>>& graph, int start) {
    int n = graph.size();
    vector<int> dist(n, INT_MAX);
    dist[start] = 0;
    
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    pq.push({0, start});
    
    while (!pq.empty()) {
        int d = pq.top().first;
        int u = pq.top().second;
        pq.pop();
        
        if (d > dist[u]) continue;
        
        for (auto& edge : graph[u]) {
            int v = edge.first;
            int w = edge.second;
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    
    return dist;
}`,
        approach: 'Dijkstra算法使用优先队列来每次选择距离最小的节点进行松弛操作，保证每个节点的最短距离被正确计算。',
        complexity: '时间复杂度：O((V+E)logV)，空间复杂度：O(V+E)',
        problemId: problems[2].id
      }
    })
  ]);

  console.log('种子数据创建成功！');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });