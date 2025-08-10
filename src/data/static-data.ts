// 静态数据 - 比赛
export const contests = [
  {
    id: "1",
    title: "新生训练赛 #1",
    description: "为新生准备的第一场训练赛，包含基础算法题目，帮助新生熟悉ACM竞赛模式。",
    startTime: "2024-01-15T14:00:00",
    endTime: "2024-01-15T17:00:00",
    status: "FINISHED",
    problemCount: 2
  },
  {
    id: "2", 
    title: "新生训练赛 #2",
    description: "第二场训练赛，难度略有提升，包含动态规划和图论相关题目。",
    startTime: "2024-01-22T14:00:00",
    endTime: "2024-01-22T17:00:00",
    status: "FINISHED",
    problemCount: 2
  },
  {
    id: "3",
    title: "新生训练赛 #3", 
    description: "最新训练赛，涵盖多种算法类型，包括字符串处理和排序算法。",
    startTime: "2024-02-01T14:00:00",
    endTime: "2024-02-01T17:00:00",
    status: "UPCOMING",
    problemCount: 2
  }
];

// 静态数据 - 标签
export const tags = [
  { id: "1", name: "数组", description: "数组相关题目", color: "blue" },
  { id: "2", name: "字符串", description: "字符串处理题目", color: "green" },
  { id: "3", name: "动态规划", description: "动态规划算法题目", color: "purple" },
  { id: "4", name: "图论", description: "图论算法题目", color: "orange" },
  { id: "5", name: "排序", description: "排序算法题目", color: "red" }
];

// 静态数据 - 题目
export const problems = [
  {
    id: "1",
    title: "两数之和",
    description: "给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出和为目标值 target 的那两个整数，并返回它们的数组下标。",
    difficulty: "EASY",
    timeLimit: 1000,
    memoryLimit: 256,
    inputDesc: "第一行包含两个整数 n 和 target，表示数组长度和目标值。第二行包含 n 个整数，表示数组元素。",
    outputDesc: "输出两个整数，表示满足条件的两个下标，按下标从小到大输出。",
    sampleInput: "4 9\n2 7 11 15",
    sampleOutput: "0 1",
    tagIds: ["1", "5"]
  },
  {
    id: "2",
    title: "最长上升子序列",
    description: "给定一个无序的整数数组，找到其中最长上升子序列的长度。",
    difficulty: "MEDIUM",
    timeLimit: 1000,
    memoryLimit: 256,
    inputDesc: "第一行包含一个整数 n，表示数组长度。第二行包含 n 个整数，表示数组元素。",
    outputDesc: "输出一个整数，表示最长上升子序列的长度。",
    sampleInput: "6\n10 9 2 5 3 7 101 18",
    sampleOutput: "4",
    tagIds: ["1", "3"]
  },
  {
    id: "3",
    title: "最短路径",
    description: "给定一个带权有向图，求从起点到终点的最短路径长度。",
    difficulty: "HARD",
    timeLimit: 2000,
    memoryLimit: 512,
    inputDesc: "第一行包含三个整数 n, m, s，分别表示节点数、边数和起点。接下来 m 行，每行包含三个整数 u, v, w，表示从 u 到 v 有一条权值为 w 的边。",
    outputDesc: "输出从起点到所有其他节点的最短距离，如果不可达则输出 -1。",
    sampleInput: "3 3 1\n1 2 2\n1 3 4\n2 3 1",
    sampleOutput: "0 2 3",
    tagIds: ["4"]
  },
  {
    id: "4",
    title: "字符串匹配",
    description: "给定两个字符串 text 和 pattern，找出 pattern 在 text 中所有出现的位置。",
    difficulty: "MEDIUM",
    timeLimit: 1000,
    memoryLimit: 256,
    inputDesc: "输入两行，第一行是字符串 text，第二行是字符串 pattern。",
    outputDesc: "输出 pattern 在 text 中所有出现的位置，从小到大输出。",
    sampleInput: "abababab\naba",
    sampleOutput: "0 2 4",
    tagIds: ["2"]
  }
];

// 静态数据 - 题解
export const solutions = [
  {
    id: "1",
    title: "两数之和 - 哈希表解法",
    content: "这道题可以使用哈希表来优化时间复杂度。我们遍历数组，对于每个元素，检查目标值减去当前元素是否在哈希表中。如果在，就返回结果；如果不在，就将当前元素加入哈希表。\n\n这种方法的时间复杂度是O(n)，空间复杂度也是O(n)，是一种非常高效的解决方案。",
    language: "JavaScript",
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
    approach: "使用哈希表存储已经遍历过的元素，这样可以在O(1)时间内查找 complement 是否存在。时间复杂度O(n)，空间复杂度O(n)。",
    complexity: "时间复杂度：O(n)，空间复杂度：O(n)",
    problemId: "1",
    contestId: "1",
    createdAt: "2024-01-16T10:00:00",
    author: "ACM集训队",
    tags: ["哈希表", "数组"]
  },
  {
    id: "2",
    title: "最长上升子序列 - 动态规划解法",
    content: "使用动态规划来解决最长上升子序列问题。定义dp[i]表示以第i个元素结尾的最长上升子序列的长度。\n\n对于每个位置i，我们需要检查所有在i之前的元素j，如果nums[i] > nums[j]，则dp[i]可以更新为dp[j] + 1的最大值。最后，整个数组的最长上升子序列长度就是dp数组中的最大值。",
    language: "Python",
    code: `def lengthOfLIS(nums):
    if not nums:
        return 0
    dp = [1] * len(nums)
    for i in range(1, len(nums)):
        for j in range(i):
            if nums[i] > nums[j]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
    approach: "动态规划：对于每个位置i，检查所有在i之前的元素j，如果nums[i] > nums[j]，则dp[i]可以更新为dp[j] + 1的最大值。",
    complexity: "时间复杂度：O(n²)，空间复杂度：O(n)",
    problemId: "2",
    contestId: "2",
    createdAt: "2024-01-23T14:30:00",
    author: "ACM集训队",
    tags: ["动态规划", "数组"]
  },
  {
    id: "3",
    title: "最短路径 - Dijkstra算法",
    content: "使用Dijkstra算法求解单源最短路径问题。该算法适用于边权非负的图，是图论中的经典算法。\n\nDijkstra算法的基本思想是贪心算法，每次选择距离起点最近的未访问节点，然后更新其邻居节点的距离。使用优先队列可以高效地实现这个过程。",
    language: "C++",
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
    approach: "Dijkstra算法使用优先队列来每次选择距离最小的节点进行松弛操作，保证每个节点的最短距离被正确计算。",
    complexity: "时间复杂度：O((V+E)logV)，空间复杂度：O(V+E)",
    problemId: "3",
    contestId: null,
    createdAt: "2024-01-25T16:45:00",
    author: "ACM集训队",
    tags: ["图论", "最短路径", "Dijkstra"]
  },
  {
    id: "4",
    title: "字符串匹配 - KMP算法",
    content: "KMP算法是一种高效的字符串匹配算法，通过预处理模式串来避免不必要的比较。\n\nKMP算法的核心思想是利用已经匹配的信息，当发生失配时，模式串向右移动尽可能远的距离，而不是每次只移动一位。这通过构建部分匹配表（next数组）来实现。",
    language: "Java",
    code: `public class KMP {
    public static List<Integer> kmpSearch(String text, String pattern) {
        List<Integer> result = new ArrayList<>();
        if (pattern.isEmpty()) return result;
        
        int[] lps = computeLPS(pattern);
        int i = 0, j = 0;
        
        while (i < text.length()) {
            if (pattern.charAt(j) == text.charAt(i)) {
                i++;
                j++;
            }
            
            if (j == pattern.length()) {
                result.add(i - j);
                j = lps[j - 1];
            } else if (i < text.length() && pattern.charAt(j) != text.charAt(i)) {
                if (j != 0) {
                    j = lps[j - 1];
                } else {
                    i++;
                }
            }
        }
        
        return result;
    }
    
    private static int[] computeLPS(String pattern) {
        int[] lps = new int[pattern.length()];
        int len = 0;
        int i = 1;
        
        while (i < pattern.length()) {
            if (pattern.charAt(i) == pattern.charAt(len)) {
                len++;
                lps[i] = len;
                i++;
            } else {
                if (len != 0) {
                    len = lps[len - 1];
                } else {
                    lps[i] = 0;
                    i++;
                }
            }
        }
        
        return lps;
    }
}`,
    approach: "KMP算法通过构建部分匹配表来避免不必要的回溯，时间复杂度为O(n+m)，其中n是文本长度，m是模式长度。",
    complexity: "时间复杂度：O(n+m)，空间复杂度：O(m)",
    problemId: "4",
    contestId: "3",
    createdAt: "2024-01-28T11:20:00",
    author: "ACM集训队",
    tags: ["字符串", "KMP算法", "模式匹配"]
  }
];

// 比赛题目关联数据
export const contestProblems = [
  { contestId: "1", problemId: "1", problemIndex: "A", points: 100 },
  { contestId: "1", problemId: "2", problemIndex: "B", points: 150 },
  { contestId: "2", problemId: "2", problemIndex: "A", points: 100 },
  { contestId: "2", problemId: "3", problemIndex: "B", points: 200 },
  { contestId: "3", problemId: "1", problemIndex: "A", points: 100 },
  { contestId: "3", problemId: "4", problemIndex: "B", points: 150 }
];

// 工具函数
export function getContestById(id: string) {
  return contests.find(c => c.id === id);
}

export function getProblemById(id: string) {
  return problems.find(p => p.id === id);
}

export function getSolutionById(id: string) {
  return solutions.find(s => s.id === id);
}

export function getTagById(id: string) {
  return tags.find(t => t.id === id);
}

export function getProblemsByContestId(contestId: string) {
  const cps = contestProblems.filter(cp => cp.contestId === contestId);
  return cps.map(cp => ({
    ...cp,
    problem: getProblemById(cp.problemId)
  }));
}

export function getSolutionsByContestId(contestId: string) {
  return solutions.filter(s => s.contestId === contestId);
}

export function getSolutionsByProblemId(problemId: string) {
  return solutions.filter(s => s.problemId === problemId);
}

export function getProblemsByTag(tagName: string) {
  return problems.filter(p => {
    const problemTags = p.tagIds.map(id => getTagById(id)?.name).filter(Boolean);
    return problemTags.includes(tagName);
  });
}