'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { BookOpen, GraduationCap, Users, BarChart3, Brain, Mic } from 'lucide-react'

export default function Home() {
  const [userRole, setUserRole] = useState<'student' | 'parent'>('student')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              AI Homeschool System
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Revolutionizing homeschool education with adaptive learning, AI-powered teaching, 
            and comprehensive progress tracking for Nursery to Class 12 following Indian curriculum standards
          </p>
        </div>

        {/* Role Selection */}
        <div className="flex justify-center mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-1 shadow-lg">
            <Button
              variant={userRole === 'student' ? 'default' : 'ghost'}
              onClick={() => setUserRole('student')}
              className="px-6 py-2"
            >
              <GraduationCap className="w-4 h-4 mr-2" />
              Student
            </Button>
            <Button
              variant={userRole === 'parent' ? 'default' : 'ghost'}
              onClick={() => setUserRole('parent')}
              className="px-6 py-2"
            >
              <Users className="w-4 h-4 mr-2" />
              Parent
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-blue-600" />
                AI Teacher
              </CardTitle>
              <CardDescription>
                Real-time voice and text interaction with an AI tutor for instant explanations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Badge variant="secondary">24/7 Available</Badge>
                <Badge variant="secondary">Voice & Text</Badge>
                <Badge variant="secondary">Age-appropriate</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-green-600" />
                Adaptive Testing
              </CardTitle>
              <CardDescription>
                Automated weekly tests with difficulty that adjusts based on performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Badge variant="secondary">Personalized</Badge>
                <Badge variant="secondary">Instant Feedback</Badge>
                <Badge variant="secondary">Progress Tracking</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-600" />
                Learning Paths
              </CardTitle>
              <CardDescription>
                Personalized curriculum paths based on strengths and weaknesses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Badge variant="secondary">NIOS Aligned</Badge>
                <Badge variant="secondary">Customizable</Badge>
                <Badge variant="secondary">Goal-oriented</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Indian Education System Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Indian Education System Integration
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-orange-600" />
                  Multiple Boards
                </CardTitle>
                <CardDescription>
                  Support for CBSE, ICSE, State Boards, NIOS, IB, and Cambridge curricula
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Badge variant="secondary">CBSE</Badge>
                  <Badge variant="secondary">ICSE</Badge>
                  <Badge variant="secondary">State Boards</Badge>
                  <Badge variant="secondary">NIOS</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-red-600" />
                  Indian Subjects
                </CardTitle>
                <CardDescription>
                  Comprehensive coverage of NCERT curriculum and regional subjects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Badge variant="secondary">Mathematics</Badge>
                  <Badge variant="secondary">Science</Badge>
                  <Badge variant="secondary">Social Studies</Badge>
                  <Badge variant="secondary">Languages</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600" />
                  Multilingual Support
                </CardTitle>
                <CardDescription>
                  Available in English, Hindi, and major regional languages
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Badge variant="secondary">English</Badge>
                  <Badge variant="secondary">Hindi</Badge>
                  <Badge variant="secondary">Tamil</Badge>
                  <Badge variant="secondary">Bengali</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Cards */}
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="dashboard" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              <TabsTrigger value="features">All Features</TabsTrigger>
            </TabsList>
            
            <TabsContent value="dashboard" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Welcome to Your {userRole === 'student' ? 'Student' : 'Parent'} Dashboard</CardTitle>
                  <CardDescription>
                    {userRole === 'student' 
                      ? 'Access your AI teacher, take tests, and track your learning progress'
                      : 'Monitor your child\'s progress, view reports, and manage learning content'
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {userRole === 'student' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <Button 
                        className="h-20 flex-col gap-2" 
                        variant="outline"
                        onClick={() => window.location.href = '/student'}
                      >
                        <Mic className="w-6 h-6" />
                        Talk to AI Teacher
                      </Button>
                      <Button 
                        className="h-20 flex-col gap-2" 
                        variant="outline"
                        onClick={() => window.location.href = '/test'}
                      >
                        <BookOpen className="w-6 h-6" />
                        Take Weekly Test
                      </Button>
                      <Button className="h-20 flex-col gap-2" variant="outline" onClick={() => window.location.href = '/reports'}>
                        <BarChart3 className="w-6 h-6" />
                        My Progress
                      </Button>
                      <Button className="h-20 flex-col gap-2" variant="outline" onClick={() => window.location.href = '/learning-path'}>
                        <GraduationCap className="w-6 h-6" />
                        Learning Path
                      </Button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <Button 
                        className="h-20 flex-col gap-2" 
                        variant="outline"
                        onClick={() => window.location.href = '/parent'}
                      >
                        <BarChart3 className="w-6 h-6" />
                        Progress Reports
                      </Button>
                      <Button className="h-20 flex-col gap-2" variant="outline">
                        <BookOpen className="w-6 h-6" />
                        Manage Content
                      </Button>
                      <Button className="h-20 flex-col gap-2" variant="outline">
                        <Users className="w-6 h-6" />
                        Student Profiles
                      </Button>
                      <Button className="h-20 flex-col gap-2" variant="outline" onClick={() => window.location.href = '/learning-path'}>
                        <GraduationCap className="w-6 h-6" />
                        Learning Paths
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="features" className="mt-6">
              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Core Features</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Brain className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium">AI Teacher Engine</p>
                        <p className="text-sm text-gray-600">Real-time tutoring with voice interaction</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <BarChart3 className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">Adaptive Testing</p>
                        <p className="text-sm text-gray-600">Personalized difficulty adjustment</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="font-medium">Learning Paths</p>
                        <p className="text-sm text-gray-600">Customized curriculum progression</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Indian Education Benefits</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="w-5 h-5 text-orange-600" />
                      <div>
                        <p className="font-medium">Board Compliance</p>
                        <p className="text-sm text-gray-600">CBSE, ICSE, State Boards & NIOS aligned</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-5 h-5 text-red-600" />
                      <div>
                        <p className="font-medium">NCERT Curriculum</p>
                        <p className="text-sm text-gray-600">Complete coverage of Indian syllabus</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-indigo-600" />
                      <div>
                        <p className="font-medium">Regional Languages</p>
                        <p className="text-sm text-gray-600">Support for 11+ Indian languages</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Copyright Footer */}
      <footer className="bg-gray-900 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-blue-400" />
              <span className="text-lg font-semibold">AI Homeschool System</span>
            </div>
            <div className="text-sm text-gray-400">
              © {new Date().getFullYear()} Morus Broadcasting Pvt Ltd. All rights reserved.
            </div>
          </div>
          <div className="mt-2 text-xs text-gray-500">
            Empowering education through AI technology | Indian Curriculum Aligned
          </div>
        </div>
      </footer>
    </div>
  )
}