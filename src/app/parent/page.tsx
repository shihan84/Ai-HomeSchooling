'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Users, 
  BarChart3, 
  BookOpen, 
  TrendingUp, 
  Download, 
  Calendar,
  Clock,
  Target,
  Award,
  AlertCircle,
  CheckCircle,
  Brain,
  FileText,
  Settings
} from 'lucide-react'

interface Student {
  id: string
  name: string
  grade: number
  avatar: string
  lastActive: string
  overallProgress: number
}

interface SubjectProgress {
  studentId: string
  subject: string
  mastery: number
  lastStudied: string
  timeSpent: number
  testScores: number[]
}

interface TestResult {
  id: string
  studentId: string
  studentName: string
  subject: string
  testTitle: string
  score: number
  totalQuestions: number
  date: string
  timeSpent: number
}

interface ActivityLog {
  id: string
  studentId: string
  studentName: string
  action: string
  subject: string
  timestamp: string
  details: string
}

export default function ParentDashboard() {
  const [selectedStudent, setSelectedStudent] = useState<string>('all')
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>('week')

  const students: Student[] = [
    {
      id: '1',
      name: 'Emma Johnson',
      grade: 8,
      avatar: '👧',
      lastActive: '2 hours ago',
      overallProgress: 78
    },
    {
      id: '2',
      name: 'Liam Smith',
      grade: 6,
      avatar: '👦',
      lastActive: '1 hour ago',
      overallProgress: 65
    },
    {
      id: '3',
      name: 'Sophia Williams',
      grade: 10,
      avatar: '👧',
      lastActive: '30 minutes ago',
      overallProgress: 85
    }
  ]

  const subjectProgress: SubjectProgress[] = [
    { studentId: '1', subject: 'Mathematics', mastery: 85, lastStudied: '2 hours ago', timeSpent: 120, testScores: [85, 90, 78] },
    { studentId: '1', subject: 'Science', mastery: 72, lastStudied: '1 day ago', timeSpent: 90, testScores: [72, 68, 75] },
    { studentId: '1', subject: 'English', mastery: 90, lastStudied: '3 hours ago', timeSpent: 150, testScores: [90, 88, 92] },
    { studentId: '1', subject: 'History', mastery: 65, lastStudied: '2 days ago', timeSpent: 60, testScores: [65, 70, 60] },
    { studentId: '2', subject: 'Mathematics', mastery: 70, lastStudied: '1 hour ago', timeSpent: 100, testScores: [70, 75, 65] },
    { studentId: '2', subject: 'Science', mastery: 60, lastStudied: '3 hours ago', timeSpent: 80, testScores: [60, 55, 65] },
    { studentId: '2', subject: 'English', mastery: 75, lastStudied: '2 hours ago', timeSpent: 120, testScores: [75, 80, 70] },
    { studentId: '3', subject: 'Mathematics', mastery: 92, lastStudied: '30 minutes ago', timeSpent: 180, testScores: [92, 95, 88] },
    { studentId: '3', subject: 'Science', mastery: 88, lastStudied: '1 hour ago', timeSpent: 140, testScores: [88, 85, 90] },
    { studentId: '3', subject: 'English', mastery: 95, lastStudied: '2 hours ago', timeSpent: 160, testScores: [95, 92, 98] },
    { studentId: '3', subject: 'History', mastery: 80, lastStudied: '1 day ago', timeSpent: 90, testScores: [80, 75, 85] }
  ]

  const testResults: TestResult[] = [
    { id: '1', studentId: '1', studentName: 'Emma Johnson', subject: 'Mathematics', testTitle: 'Weekly Test - Algebra', score: 85, totalQuestions: 20, date: '2024-01-15', timeSpent: 25 },
    { id: '2', studentId: '1', studentName: 'Emma Johnson', subject: 'Science', testTitle: 'Chemistry Basics', score: 72, totalQuestions: 15, date: '2024-01-14', timeSpent: 20 },
    { id: '3', studentId: '2', studentName: 'Liam Smith', subject: 'Mathematics', testTitle: 'Geometry Quiz', score: 70, totalQuestions: 10, date: '2024-01-15', timeSpent: 15 },
    { id: '4', studentId: '3', studentName: 'Sophia Williams', subject: 'English', testTitle: 'Literature Analysis', score: 95, totalQuestions: 25, date: '2024-01-15', timeSpent: 30 },
    { id: '5', studentId: '1', studentName: 'Emma Johnson', subject: 'English', testTitle: 'Grammar Test', score: 90, totalQuestions: 18, date: '2024-01-13', timeSpent: 22 }
  ]

  const activityLog: ActivityLog[] = [
    { id: '1', studentId: '1', studentName: 'Emma Johnson', action: 'Completed Test', subject: 'Mathematics', timestamp: '2 hours ago', details: 'Scored 85% on Algebra test' },
    { id: '2', studentId: '3', studentName: 'Sophia Williams', action: 'AI Session', subject: 'English', timestamp: '2 hours ago', details: 'Asked 5 questions about literature' },
    { id: '3', studentId: '2', studentName: 'Liam Smith', action: 'Started Lesson', subject: 'Science', timestamp: '3 hours ago', details: 'Began Chemistry chapter 3' },
    { id: '4', studentId: '1', studentName: 'Emma Johnson', action: 'AI Session', subject: 'English', timestamp: '3 hours ago', details: 'Practiced grammar for 30 minutes' },
    { id: '5', studentId: '3', studentName: 'Sophia Williams', action: 'Completed Test', subject: 'English', timestamp: '4 hours ago', details: 'Scored 95% on Literature test' }
  ]

  const filteredProgress = selectedStudent === 'all' 
    ? subjectProgress 
    : subjectProgress.filter(p => p.studentId === selectedStudent)

  const filteredTestResults = selectedStudent === 'all'
    ? testResults
    : testResults.filter(t => t.studentId === selectedStudent)

  const filteredActivity = selectedStudent === 'all'
    ? activityLog
    : activityLog.filter(a => a.studentId === selectedStudent)

  const getOverallStats = () => {
    if (selectedStudent === 'all') {
      const avgProgress = students.reduce((sum, student) => sum + student.overallProgress, 0) / students.length
      const totalTests = testResults.length
      const avgScore = testResults.reduce((sum, test) => sum + test.score, 0) / totalTests
      const totalTime = subjectProgress.reduce((sum, progress) => sum + progress.timeSpent, 0)
      
      return {
        avgProgress: Math.round(avgProgress),
        totalTests,
        avgScore: Math.round(avgScore),
        totalTime
      }
    } else {
      const studentProgress = subjectProgress.filter(p => p.studentId === selectedStudent)
      const studentTests = testResults.filter(t => t.studentId === selectedStudent)
      const avgMastery = studentProgress.reduce((sum, p) => sum + p.mastery, 0) / studentProgress.length
      const avgScore = studentTests.reduce((sum, t) => sum + t.score, 0) / studentTests.length
      const totalTime = studentProgress.reduce((sum, p) => sum + p.timeSpent, 0)
      
      return {
        avgProgress: Math.round(avgMastery),
        totalTests: studentTests.length,
        avgScore: Math.round(avgScore),
        totalTime
      }
    }
  }

  const stats = getOverallStats()

  const generateReport = () => {
    // Simulate PDF report generation
    alert('PDF report would be generated here with detailed progress analytics')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Parent Dashboard</h1>
              <p className="text-sm text-gray-600 dark:text-gray-300">Monitor your children's educational progress</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Select value={selectedStudent} onValueChange={setSelectedStudent}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select student" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Students</SelectItem>
                {students.map(student => (
                  <SelectItem key={student.id} value={student.id}>
                    {student.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={generateReport} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Report
            </Button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.avgProgress}%</div>
              <p className="text-xs text-muted-foreground">
                {selectedStudent === 'all' ? 'Average across all students' : 'Student average'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tests Completed</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalTests}</div>
              <p className="text-xs text-muted-foreground">
                {selectedTimeframe === 'week' ? 'This week' : selectedTimeframe === 'month' ? 'This month' : 'This year'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.avgScore}%</div>
              <p className="text-xs text-muted-foreground">
                Across all subjects
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Time Spent</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(stats.totalTime / 60)}h</div>
              <p className="text-xs text-muted-foreground">
                Total learning time
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="progress" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="progress">Progress Overview</TabsTrigger>
            <TabsTrigger value="students">Student Profiles</TabsTrigger>
            <TabsTrigger value="tests">Test Results</TabsTrigger>
            <TabsTrigger value="activity">Activity Log</TabsTrigger>
          </TabsList>

          <TabsContent value="progress" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Subject Progress</CardTitle>
                <CardDescription>
                  Detailed progress breakdown by subject
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {filteredProgress.map((progress, index) => {
                    const student = students.find(s => s.id === progress.studentId)
                    const avgScore = progress.testScores.reduce((sum, score) => sum + score, 0) / progress.testScores.length
                    const trend = progress.testScores[progress.testScores.length - 1] > progress.testScores[0] ? 'up' : 'down'
                    
                    return (
                      <div key={index} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                              <span className="text-sm">{student?.avatar}</span>
                            </div>
                            <div>
                              <h3 className="font-medium">{progress.subject}</h3>
                              <p className="text-sm text-gray-600">{student?.name} • Grade {student?.grade}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm font-medium">{progress.mastery}%</p>
                              <p className="text-xs text-gray-600">Mastery</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">{Math.round(avgScore)}%</p>
                              <p className="text-xs text-gray-600">Avg Score</p>
                            </div>
                            <Badge variant={trend === 'up' ? 'default' : 'secondary'}>
                              {trend === 'up' ? 'Improving' : 'Needs Focus'}
                            </Badge>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs">Mastery Progress</span>
                              <span className="text-xs">{progress.mastery}%</span>
                            </div>
                            <Progress value={progress.mastery} className="h-2" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs">Test Performance</span>
                              <span className="text-xs">{Math.round(avgScore)}%</span>
                            </div>
                            <Progress value={avgScore} className="h-2" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-600">
                          <span>Last studied: {progress.lastStudied}</span>
                          <span>Time spent: {Math.round(progress.timeSpent / 60)}h {progress.timeSpent % 60}m</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {students.map(student => (
                <Card key={student.id}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-2xl">
                        {student.avatar}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{student.name}</CardTitle>
                        <CardDescription>Grade {student.grade}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Overall Progress</span>
                        <span className="text-sm font-medium">{student.overallProgress}%</span>
                      </div>
                      <Progress value={student.overallProgress} className="h-2" />
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Recent Activity</p>
                      <div className="space-y-1">
                        {activityLog
                          .filter(a => a.studentId === student.id)
                          .slice(0, 3)
                          .map(activity => (
                            <div key={activity.id} className="flex items-center gap-2 text-xs">
                              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                              <span className="truncate">{activity.action} - {activity.subject}</span>
                            </div>
                          ))
                        }
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <span>Last active: {student.lastActive}</span>
                      <Badge variant="outline">Active</Badge>
                    </div>

                    <Button className="w-full" variant="outline">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tests" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Test Results</CardTitle>
                <CardDescription>
                  Comprehensive test performance data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Test</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTestResults.map(result => (
                      <TableRow key={result.id}>
                        <TableCell className="font-medium">{result.studentName}</TableCell>
                        <TableCell>{result.subject}</TableCell>
                        <TableCell>{result.testTitle}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className={result.score >= 80 ? 'text-green-600' : result.score >= 60 ? 'text-yellow-600' : 'text-red-600'}>
                              {result.score}%
                            </span>
                            {result.score >= 80 ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-red-600" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{result.date}</TableCell>
                        <TableCell>{result.timeSpent} min</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Real-time activity feed from all students
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredActivity.map(activity => (
                    <div key={activity.id} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        {activity.action === 'Completed Test' ? (
                          <BookOpen className="w-4 h-4 text-blue-600" />
                        ) : activity.action === 'AI Session' ? (
                          <Brain className="w-4 h-4 text-purple-600" />
                        ) : (
                          <Target className="w-4 h-4 text-green-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium">{activity.studentName}</h4>
                          <span className="text-xs text-gray-600">{activity.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">
                          {activity.action} • {activity.subject}
                        </p>
                        <p className="text-xs text-gray-500">{activity.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}