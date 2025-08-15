'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  Calendar, 
  Clock, 
  Target,
  Award,
  BookOpen,
  Brain,
  FileText,
  PieChart,
  Activity,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

interface ProgressReport {
  id: string
  studentName: string
  grade: number
  overallProgress: number
  timeSpent: number
  testsCompleted: number
  averageScore: number
  subjects: SubjectReport[]
  generatedAt: string
}

interface SubjectReport {
  subject: string
  mastery: number
  timeSpent: number
  testsCompleted: number
  averageScore: number
  lastStudied: string
  topics: TopicProgress[]
  recommendations: string[]
}

interface TopicProgress {
  topic: string
  mastery: number
  status: 'completed' | 'in-progress' | 'not-started'
  lastAccessed: string
}

interface LearningActivity {
  date: string
  activities: Activity[]
}

interface Activity {
  time: string
  type: 'test' | 'ai-session' | 'lesson' | 'practice'
  subject: string
  duration: number
  details: string
  score?: number
}

export default function ReportsPage() {
  const [selectedStudent, setSelectedStudent] = useState<string>('emma')
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>('month')
  const [selectedReportType, setSelectedReportType] = useState<string>('comprehensive')

  const progressReports: ProgressReport[] = [
    {
      id: '1',
      studentName: 'Emma Johnson',
      grade: 8,
      overallProgress: 78,
      timeSpent: 45,
      testsCompleted: 12,
      averageScore: 82,
      generatedAt: '2024-01-15T10:30:00Z',
      subjects: [
        {
          subject: 'Mathematics',
          mastery: 85,
          timeSpent: 15,
          testsCompleted: 4,
          averageScore: 85,
          lastStudied: '2024-01-15',
          topics: [
            { topic: 'Algebra', mastery: 88, status: 'completed', lastAccessed: '2024-01-15' },
            { topic: 'Geometry', mastery: 75, status: 'in-progress', lastAccessed: '2024-01-14' },
            { topic: 'Statistics', mastery: 92, status: 'completed', lastAccessed: '2024-01-12' }
          ],
          recommendations: [
            'Continue with Geometry - showing good progress',
            'Consider advanced algebra topics',
            'Practice more word problems'
          ]
        },
        {
          subject: 'Science',
          mastery: 72,
          timeSpent: 12,
          testsCompleted: 3,
          averageScore: 72,
          lastStudied: '2024-01-14',
          topics: [
            { topic: 'Chemistry', mastery: 68, status: 'in-progress', lastAccessed: '2024-01-14' },
            { topic: 'Physics', mastery: 75, status: 'in-progress', lastAccessed: '2024-01-13' },
            { topic: 'Biology', mastery: 73, status: 'in-progress', lastAccessed: '2024-01-12' }
          ],
          recommendations: [
            'Focus on Chemistry basics',
            'Review physics formulas',
            'Complete biology chapter 3'
          ]
        },
        {
          subject: 'English',
          mastery: 90,
          timeSpent: 10,
          testsCompleted: 3,
          averageScore: 90,
          lastStudied: '2024-01-15',
          topics: [
            { topic: 'Grammar', mastery: 95, status: 'completed', lastAccessed: '2024-01-15' },
            { topic: 'Literature', mastery: 88, status: 'in-progress', lastAccessed: '2024-01-14' },
            { topic: 'Writing', mastery: 87, status: 'in-progress', lastAccessed: '2024-01-13' }
          ],
          recommendations: [
            'Excellent progress in Grammar',
            'Continue with literature analysis',
            'Practice essay writing'
          ]
        }
      ]
    }
  ]

  const learningActivities: LearningActivity[] = [
    {
      date: '2024-01-15',
      activities: [
        { time: '09:00', type: 'ai-session', subject: 'Mathematics', duration: 25, details: 'Algebra help with equations' },
        { time: '10:30', type: 'test', subject: 'Mathematics', duration: 30, details: 'Weekly algebra test', score: 85 },
        { time: '14:00', type: 'lesson', subject: 'English', duration: 45, details: 'Grammar review' },
        { time: '15:30', type: 'practice', subject: 'Science', duration: 20, details: 'Chemistry exercises' }
      ]
    },
    {
      date: '2024-01-14',
      activities: [
        { time: '09:30', type: 'ai-session', subject: 'Science', duration: 20, details: 'Chemistry concepts' },
        { time: '11:00', type: 'lesson', subject: 'Mathematics', duration: 40, details: 'Geometry introduction' },
        { time: '13:30', type: 'practice', subject: 'English', duration: 30, details: 'Literature analysis' }
      ]
    }
  ]

  const currentReport = progressReports.find(report => report.studentName.toLowerCase().includes(selectedStudent))

  const generatePDFReport = () => {
    // Simulate PDF generation
    const reportData = {
      student: currentReport?.studentName,
      grade: currentReport?.grade,
      progress: currentReport?.overallProgress,
      generatedAt: new Date().toISOString()
    }
    
    alert(`PDF report would be generated here with data: ${JSON.stringify(reportData, null, 2)}`)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100 dark:bg-green-900'
      case 'in-progress': return 'text-blue-600 bg-blue-100 dark:bg-blue-900'
      case 'not-started': return 'text-gray-600 bg-gray-100 dark:bg-gray-900'
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900'
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'test': return <BookOpen className="w-4 h-4" />
      case 'ai-session': return <Brain className="w-4 h-4" />
      case 'lesson': return <Target className="w-4 h-4" />
      case 'practice': return <Activity className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'test': return 'text-red-600 bg-red-100 dark:bg-red-900'
      case 'ai-session': return 'text-purple-600 bg-purple-100 dark:bg-purple-900'
      case 'lesson': return 'text-blue-600 bg-blue-100 dark:bg-blue-900'
      case 'practice': return 'text-green-600 bg-green-100 dark:bg-green-900'
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Progress Reports</h1>
              <p className="text-sm text-gray-600 dark:text-gray-300">Comprehensive analytics and performance tracking</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Select value={selectedStudent} onValueChange={setSelectedStudent}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select student" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="emma">Emma Johnson</SelectItem>
                <SelectItem value="liam">Liam Smith</SelectItem>
                <SelectItem value="sophia">Sophia Williams</SelectItem>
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
            <Button onClick={generatePDFReport} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>

        {currentReport && (
          <div className="space-y-6">
            {/* Overview Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{currentReport.overallProgress}%</div>
                  <p className="text-xs text-muted-foreground">+5% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Time Spent</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{currentReport.timeSpent}h</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Tests Completed</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{currentReport.testsCompleted}</div>
                  <p className="text-xs text-muted-foreground">{selectedTimeframe}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Score</CardTitle>
                  <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{currentReport.averageScore}%</div>
                  <p className="text-xs text-muted-foreground">Across all subjects</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Streak</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">7 days</div>
                  <p className="text-xs text-muted-foreground">Keep it up!</p>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="subjects">Subject Details</TabsTrigger>
                <TabsTrigger value="activity">Activity Log</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Subject Progress Overview */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Subject Progress</CardTitle>
                      <CardDescription>
                        Mastery levels across all subjects
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {currentReport.subjects.map((subject, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">{subject.subject}</span>
                              <span className="text-sm text-gray-600">{subject.mastery}%</span>
                            </div>
                            <Progress value={subject.mastery} className="h-3" />
                            <div className="flex items-center justify-between text-xs text-gray-600">
                              <span>{subject.testsCompleted} tests</span>
                              <span>{subject.timeSpent}h spent</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Achievements */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Achievements</CardTitle>
                      <CardDescription>
                        Milestones and accomplishments
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                          <div>
                            <p className="font-medium text-sm">Mathematics Master</p>
                            <p className="text-xs text-gray-600">Achieved 85% mastery in Mathematics</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <Award className="w-6 h-6 text-blue-600" />
                          <div>
                            <p className="font-medium text-sm">Test Champion</p>
                            <p className="text-xs text-gray-600">Completed 12 tests this month</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <Brain className="w-6 h-6 text-purple-600" />
                          <div>
                            <p className="font-medium text-sm">AI Enthusiast</p>
                            <p className="text-xs text-gray-600">25 AI teacher sessions completed</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recommendations */}
                <Card>
                  <CardHeader>
                    <CardTitle>Personalized Recommendations</CardTitle>
                    <CardDescription>
                      AI-generated suggestions for improvement
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {currentReport.subjects.map((subject, index) => (
                        <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <h4 className="font-medium mb-2">{subject.subject}</h4>
                          <ul className="space-y-1 text-sm">
                            {subject.recommendations.map((rec, recIndex) => (
                              <li key={recIndex} className="flex items-start gap-2">
                                <div className="w-1 h-1 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                <span>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="subjects" className="space-y-6">
                {currentReport.subjects.map((subject, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>{subject.subject}</span>
                        <Badge variant="outline">{subject.mastery}% Mastery</Badge>
                      </CardTitle>
                      <CardDescription>
                        Detailed progress and topic breakdown
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium mb-3">Topic Progress</h4>
                          <div className="space-y-3">
                            {subject.topics.map((topic, topicIndex) => (
                              <div key={topicIndex} className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm">{topic.topic}</span>
                                  <div className="flex items-center gap-2">
                                    <Badge 
                                      variant="secondary" 
                                      className={getStatusColor(topic.status)}
                                    >
                                      {topic.status.replace('-', ' ')}
                                    </Badge>
                                    <span className="text-xs text-gray-600">{topic.mastery}%</span>
                                  </div>
                                </div>
                                <Progress value={topic.mastery} className="h-2" />
                                <p className="text-xs text-gray-500">Last accessed: {topic.lastAccessed}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium mb-3">Subject Statistics</h4>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <div className="text-lg font-bold text-blue-600">{subject.timeSpent}h</div>
                                <div className="text-xs text-gray-600">Time Spent</div>
                              </div>
                              <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                <div className="text-lg font-bold text-green-600">{subject.testsCompleted}</div>
                                <div className="text-xs text-gray-600">Tests</div>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span>Average Score</span>
                                <span className="font-medium">{subject.averageScore}%</span>
                              </div>
                              <Progress value={subject.averageScore} className="h-2" />
                            </div>
                            <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                              <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                Last studied: {subject.lastStudied}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="activity" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Learning Activity Log</CardTitle>
                    <CardDescription>
                      Detailed timeline of learning activities
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {learningActivities.map((day, dayIndex) => (
                        <div key={dayIndex}>
                          <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                            {new Date(day.date).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </h4>
                          <div className="space-y-3">
                            {day.activities.map((activity, activityIndex) => (
                              <div key={activityIndex} className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
                                  {getActivityIcon(activity.type)}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-1">
                                    <h5 className="font-medium capitalize">{activity.type.replace('-', ' ')}</h5>
                                    <div className="flex items-center gap-3 text-sm text-gray-600">
                                      <span>{activity.time}</span>
                                      <span>{activity.duration} min</span>
                                      {activity.score && (
                                        <Badge variant="outline">Score: {activity.score}%</Badge>
                                      )}
                                    </div>
                                  </div>
                                  <p className="text-sm text-gray-600 mb-1">{activity.subject}</p>
                                  <p className="text-sm text-gray-500">{activity.details}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Performance Trends</CardTitle>
                      <CardDescription>
                        Score progression over time
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="h-48 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-600">Performance chart would be displayed here</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="text-lg font-bold text-green-600">+12%</p>
                            <p className="text-xs text-gray-600">Math Improvement</p>
                          </div>
                          <div>
                            <p className="text-lg font-bold text-blue-600">+8%</p>
                            <p className="text-xs text-gray-600">Science Improvement</p>
                          </div>
                          <div>
                            <p className="text-lg font-bold text-purple-600">+15%</p>
                            <p className="text-xs text-gray-600">English Improvement</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Learning Distribution</CardTitle>
                      <CardDescription>
                        Time spent across different activities
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="h-48 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <PieChart className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-600">Pie chart would be displayed here</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">AI Sessions</span>
                            <span className="text-sm font-medium">35%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Tests</span>
                            <span className="text-sm font-medium">25%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Lessons</span>
                            <span className="text-sm font-medium">30%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Practice</span>
                            <span className="text-sm font-medium">10%</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Key Metrics</CardTitle>
                    <CardDescription>
                      Important performance indicators
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Metric</TableHead>
                          <TableHead>Current</TableHead>
                          <TableHead>Previous</TableHead>
                          <TableHead>Change</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>Overall Progress</TableCell>
                          <TableCell>78%</TableCell>
                          <TableCell>73%</TableCell>
                          <TableCell className="text-green-600">+5%</TableCell>
                          <TableCell>
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Average Test Score</TableCell>
                          <TableCell>82%</TableCell>
                          <TableCell>79%</TableCell>
                          <TableCell className="text-green-600">+3%</TableCell>
                          <TableCell>
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Daily Active Time</TableCell>
                          <TableCell>1.5h</TableCell>
                          <TableCell>1.2h</TableCell>
                          <TableCell className="text-green-600">+0.3h</TableCell>
                          <TableCell>
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>AI Sessions</TableCell>
                          <TableCell>25</TableCell>
                          <TableCell>30</TableCell>
                          <TableCell className="text-red-600">-5</TableCell>
                          <TableCell>
                            <AlertCircle className="w-4 h-4 text-red-600" />
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  )
}