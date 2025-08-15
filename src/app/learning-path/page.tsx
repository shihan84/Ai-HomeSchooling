'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CheckCircle, Circle, Clock, Target, TrendingUp, BookOpen, Brain, Award } from 'lucide-react'

interface LearningPathItem {
  id: string
  title: string
  description: string
  subject: string
  difficulty: number
  estimatedTime: number
  isCompleted: boolean
  isLocked: boolean
  prerequisites: string[]
  mastery: number
  topics: string[]
}

interface LearningPath {
  id: string
  title: string
  description: string
  subject: string
  grade: number
  overallProgress: number
  estimatedCompletionTime: number
  items: LearningPathItem[]
  adaptiveRecommendations: string[]
}

export default function LearningPathPage() {
  const [selectedPath, setSelectedPath] = useState<string>('mathematics')
  const [showDetails, setShowDetails] = useState<string | null>(null)

  const learningPaths: LearningPath[] = [
    {
      id: 'mathematics',
      title: 'Mathematics Mastery Path',
      description: 'Comprehensive mathematics curriculum from basic arithmetic to advanced algebra',
      subject: 'Mathematics',
      grade: 8,
      overallProgress: 65,
      estimatedCompletionTime: 120,
      items: [
        {
          id: '1',
          title: 'Number Systems and Operations',
          description: 'Understanding whole numbers, integers, fractions, and decimals',
          subject: 'Mathematics',
          difficulty: 1,
          estimatedTime: 15,
          isCompleted: true,
          isLocked: false,
          prerequisites: [],
          mastery: 95,
          topics: ['Whole Numbers', 'Integers', 'Fractions', 'Decimals']
        },
        {
          id: '2',
          title: 'Basic Algebra',
          description: 'Introduction to variables, expressions, and simple equations',
          subject: 'Mathematics',
          difficulty: 2,
          estimatedTime: 20,
          isCompleted: true,
          isLocked: false,
          prerequisites: ['1'],
          mastery: 88,
          topics: ['Variables', 'Expressions', 'Simple Equations']
        },
        {
          id: '3',
          title: 'Geometry Fundamentals',
          description: 'Shapes, angles, area, and perimeter calculations',
          subject: 'Mathematics',
          difficulty: 2,
          estimatedTime: 18,
          isCompleted: false,
          isLocked: false,
          prerequisites: ['1'],
          mastery: 45,
          topics: ['Shapes', 'Angles', 'Area', 'Perimeter']
        },
        {
          id: '4',
          title: 'Advanced Algebra',
          description: 'Quadratic equations, factoring, and algebraic functions',
          subject: 'Mathematics',
          difficulty: 4,
          estimatedTime: 25,
          isCompleted: false,
          isLocked: false,
          prerequisites: ['2'],
          mastery: 30,
          topics: ['Quadratic Equations', 'Factoring', 'Functions']
        },
        {
          id: '5',
          title: 'Statistics and Probability',
          description: 'Data analysis, graphs, and basic probability concepts',
          subject: 'Mathematics',
          difficulty: 3,
          estimatedTime: 22,
          isCompleted: false,
          isLocked: true,
          prerequisites: ['1', '3'],
          mastery: 0,
          topics: ['Data Analysis', 'Graphs', 'Probability']
        }
      ],
      adaptiveRecommendations: [
        'Focus on Geometry Fundamentals next - your progress shows this would be the optimal next step',
        'Consider reviewing Basic Algebra before moving to Advanced Algebra',
        'Your strong performance in Number Systems suggests you\'re ready for more challenging topics'
      ]
    },
    {
      id: 'science',
      title: 'Science Exploration Path',
      description: 'Integrated science curriculum covering physics, chemistry, and biology',
      subject: 'Science',
      grade: 8,
      overallProgress: 40,
      estimatedCompletionTime: 150,
      items: [
        {
          id: '6',
          title: 'Scientific Method',
          description: 'Understanding how scientists investigate and discover',
          subject: 'Science',
          difficulty: 1,
          estimatedTime: 12,
          isCompleted: true,
          isLocked: false,
          prerequisites: [],
          mastery: 92,
          topics: ['Observation', 'Hypothesis', 'Experimentation', 'Conclusion']
        },
        {
          id: '7',
          title: 'Chemistry Basics',
          description: 'Atoms, molecules, and chemical reactions',
          subject: 'Science',
          difficulty: 2,
          estimatedTime: 20,
          isCompleted: false,
          isLocked: false,
          prerequisites: ['6'],
          mastery: 25,
          topics: ['Atoms', 'Molecules', 'Chemical Reactions', 'Periodic Table']
        },
        {
          id: '8',
          title: 'Physics Fundamentals',
          description: 'Forces, motion, and energy',
          subject: 'Science',
          difficulty: 3,
          estimatedTime: 25,
          isCompleted: false,
          isLocked: true,
          prerequisites: ['6'],
          mastery: 0,
          topics: ['Forces', 'Motion', 'Energy', 'Simple Machines']
        }
      ],
      adaptiveRecommendations: [
        'Continue with Chemistry Basics - you\'re making good progress',
        'Your understanding of Scientific Method is excellent - build on this foundation',
        'Consider spending more time on Chemistry before moving to Physics'
      ]
    }
  ]

  const currentPath = learningPaths.find(path => path.id === selectedPath)

  const getDifficultyColor = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'text-green-600 bg-green-100 dark:bg-green-900'
      case 2: return 'text-blue-600 bg-blue-100 dark:bg-blue-900'
      case 3: return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900'
      case 4: return 'text-orange-600 bg-orange-100 dark:bg-orange-900'
      case 5: return 'text-red-600 bg-red-100 dark:bg-red-900'
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900'
    }
  }

  const getDifficultyText = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'Beginner'
      case 2: return 'Easy'
      case 3: return 'Medium'
      case 4: return 'Hard'
      case 5: return 'Expert'
      default: return 'Unknown'
    }
  }

  const startLearningItem = (itemId: string) => {
    const item = currentPath?.items.find(i => i.id === itemId)
    if (item && !item.isLocked) {
      alert(`Starting learning: ${item.title}`)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Learning Paths</h1>
              <p className="text-sm text-gray-600 dark:text-gray-300">Personalized curriculum tailored to your progress</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary">Grade 8</Badge>
            <Badge variant="outline">Adaptive Learning</Badge>
          </div>
        </div>

        {/* Path Selection */}
        <div className="flex gap-3 mb-6">
          {learningPaths.map(path => (
            <Button
              key={path.id}
              variant={selectedPath === path.id ? "default" : "outline"}
              onClick={() => setSelectedPath(path.id)}
              className="flex-1"
            >
              <div className="text-center">
                <div className="font-medium">{path.title}</div>
                <div className="text-xs opacity-70">{path.subject}</div>
              </div>
            </Button>
          ))}
        </div>

        {currentPath && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Learning Path */}
            <div className="lg:col-span-2 space-y-6">
              {/* Path Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{currentPath.title}</span>
                    <Badge variant="outline">{currentPath.subject}</Badge>
                  </CardTitle>
                  <CardDescription>{currentPath.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{currentPath.overallProgress}%</div>
                      <div className="text-sm text-gray-600">Complete</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {currentPath.items.filter(item => item.isCompleted).length}/{currentPath.items.length}
                      </div>
                      <div className="text-sm text-gray-600">Modules</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {Math.round(currentPath.estimatedCompletionTime * (1 - currentPath.overallProgress / 100))}
                      </div>
                      <div className="text-sm text-gray-600">Hours Left</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Overall Progress</span>
                      <span>{currentPath.overallProgress}%</span>
                    </div>
                    <Progress value={currentPath.overallProgress} className="h-3" />
                  </div>
                </CardContent>
              </Card>

              {/* Learning Path Items */}
              <Card>
                <CardHeader>
                  <CardTitle>Learning Modules</CardTitle>
                  <CardDescription>
                    Complete modules in order to unlock advanced content
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentPath.items.map((item, index) => (
                      <div key={item.id} className="border rounded-lg p-4 bg-white dark:bg-gray-800">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-1">
                              {item.isCompleted ? (
                                <CheckCircle className="w-5 h-5 text-green-600" />
                              ) : item.isLocked ? (
                                <Circle className="w-5 h-5 text-gray-400" />
                              ) : (
                                <Circle className="w-5 h-5 text-blue-600" />
                              )}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-medium text-gray-900 dark:text-white">
                                {index + 1}. {item.title}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                                {item.description}
                              </p>
                              <div className="flex items-center gap-3 mb-2">
                                <Badge 
                                  variant="secondary" 
                                  className={getDifficultyColor(item.difficulty)}
                                >
                                  {getDifficultyText(item.difficulty)}
                                </Badge>
                                <div className="flex items-center gap-1 text-sm text-gray-600">
                                  <Clock className="w-4 h-4" />
                                  {item.estimatedTime}h
                                </div>
                                {item.isCompleted && (
                                  <Badge variant="outline" className="text-green-600">
                                    Completed
                                  </Badge>
                                )}
                              </div>
                              {item.mastery > 0 && !item.isCompleted && (
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between text-xs">
                                    <span>Mastery</span>
                                    <span>{item.mastery}%</span>
                                  </div>
                                  <Progress value={item.mastery} className="h-2" />
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-1">
                            {item.topics.map((topic, topicIndex) => (
                              <Badge key={topicIndex} variant="outline" className="text-xs">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            {showDetails === item.id ? (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowDetails(null)}
                              >
                                Hide Details
                              </Button>
                            ) : (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowDetails(item.id)}
                              >
                                View Details
                              </Button>
                            )}
                            {!item.isLocked && !item.isCompleted && (
                              <Button
                                size="sm"
                                onClick={() => startLearningItem(item.id)}
                              >
                                Start Learning
                              </Button>
                            )}
                          </div>
                        </div>

                        {showDetails === item.id && (
                          <div className="mt-4 pt-4 border-t">
                            <div className="grid md:grid-cols-2 gap-4 text-sm">
                              <div>
                                <h4 className="font-medium mb-2">Prerequisites</h4>
                                {item.prerequisites.length > 0 ? (
                                  <ul className="space-y-1">
                                    {item.prerequisites.map((prereq, prereqIndex) => {
                                      const prereqItem = currentPath.items.find(i => i.id === prereq)
                                      return (
                                        <li key={prereqIndex} className="flex items-center gap-2">
                                          {prereqItem?.isCompleted ? (
                                            <CheckCircle className="w-4 h-4 text-green-600" />
                                          ) : (
                                            <Circle className="w-4 h-4 text-gray-400" />
                                          )}
                                          {prereqItem?.title}
                                        </li>
                                      )
                                    })}
                                  </ul>
                                ) : (
                                  <p className="text-gray-600">No prerequisites required</p>
                                )}
                              </div>
                              <div>
                                <h4 className="font-medium mb-2">Learning Objectives</h4>
                                <ul className="space-y-1 text-gray-600">
                                  <li>• Understand core concepts</li>
                                  <li>• Apply knowledge in practice</li>
                                  <li>• Complete related exercises</li>
                                  <li>• Pass assessment tests</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Adaptive Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    AI Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {currentPath.adaptiveRecommendations.map((recommendation, index) => (
                      <div key={index} className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm">{recommendation}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Progress Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Progress Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Completed Modules</span>
                      <span className="text-sm font-medium">
                        {currentPath.items.filter(item => item.isCompleted).length}/{currentPath.items.length}
                      </span>
                    </div>
                    <Progress 
                      value={(currentPath.items.filter(item => item.isCompleted).length / currentPath.items.length) * 100} 
                      className="h-2" 
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Time Invested</span>
                      <span className="text-sm font-medium">
                        {Math.round(currentPath.estimatedCompletionTime * (currentPath.overallProgress / 100))}h
                      </span>
                    </div>
                    <Progress 
                      value={currentPath.overallProgress} 
                      className="h-2" 
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Average Mastery</span>
                      <span className="text-sm font-medium">
                        {Math.round(currentPath.items.reduce((sum, item) => sum + item.mastery, 0) / currentPath.items.length)}%
                      </span>
                    </div>
                    <Progress 
                      value={currentPath.items.reduce((sum, item) => sum + item.mastery, 0) / currentPath.items.length} 
                      className="h-2" 
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Study Materials
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Target className="w-4 h-4 mr-2" />
                    Take Assessment
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Award className="w-4 h-4 mr-2" />
                    View Certificates
                  </Button>
                  <Button className="w-full justify-start" variant="outline" onClick={() => window.location.href = '/student'}>
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Back to Dashboard
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}