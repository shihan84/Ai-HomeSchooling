'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { 
  Brain, 
  Mic, 
  MicOff, 
  Send, 
  BookOpen, 
  BarChart3, 
  GraduationCap,
  Clock,
  Target,
  TrendingUp,
  Volume2,
  VolumeX
} from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'ai'
  content: string
  timestamp: Date
}

interface SubjectProgress {
  subject: string
  mastery: number
  lastStudied: string
  color: string
}

export default function StudentDashboard() {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hello! I\'m your AI teacher. How can I help you today? You can ask me questions about any subject, request explanations, or get help with your homework.',
      timestamp: new Date()
    }
  ])
  const [subjects] = useState<SubjectProgress[]>([
    { subject: 'Mathematics', mastery: 75, lastStudied: '2 hours ago', color: 'bg-blue-500' },
    { subject: 'Science', mastery: 60, lastStudied: '1 day ago', color: 'bg-green-500' },
    { subject: 'English', mastery: 85, lastStudied: '3 hours ago', color: 'bg-purple-500' },
    { subject: 'History', mastery: 45, lastStudied: '2 days ago', color: 'bg-orange-500' }
  ])
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!message.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setMessage('')

    // Simulate AI response with educational content
    setTimeout(() => {
      let aiResponse = ''
      const lowerMessage = message.toLowerCase()
      
      if (lowerMessage.includes('algebra') || lowerMessage.includes('math')) {
        aiResponse = `I'd be happy to help you with ${message.includes('algebra') ? 'algebra' : 'math'}! Let me explain the key concepts:\n\n1. **Variables**: These are letters (like x, y, z) that represent unknown values\n2. **Equations**: Mathematical statements that show two expressions are equal\n3. **Solving**: Finding the value of the variable that makes the equation true\n\nFor example, in the equation 2x + 3 = 11:\n- Subtract 3 from both sides: 2x = 8\n- Divide both sides by 2: x = 4\n\nWould you like me to explain a specific concept or help you solve a particular problem?`
      } else if (lowerMessage.includes('photosynthesis') || lowerMessage.includes('plant')) {
        aiResponse = `Photosynthesis is the process by which plants make their own food! Here's how it works:\n\n**The Process:**
1. Plants absorb sunlight through their leaves
2. They take in carbon dioxide from the air
3. They absorb water from the soil through their roots
4. Using chlorophyll (the green pigment in leaves), they convert these into glucose (sugar) and oxygen\n\n**The Chemical Equation:**
6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂\n\n**Why it's important:**
- Produces oxygen that we breathe
- Creates food for the plant
- Forms the base of most food chains\n\nWould you like to know more about any specific part of this process?`
      } else if (lowerMessage.includes('capital') && lowerMessage.includes('france')) {
        aiResponse = `The capital of France is Paris!\n\n**Interesting Facts about Paris:**
- **Population**: About 2.1 million people live in the city proper
- **Location**: Situated in the north-central part of France on the Seine River
- **Famous Landmarks**: 
  - Eiffel Tower (324 meters tall)
  - Louvre Museum (world's largest art museum)
  - Notre-Dame Cathedral
  - Arc de Triomphe\n\n**Historical Significance:**
- Founded over 2,000 years ago by the Parisii tribe
- Became the capital of France in 987 AD
- Known as the "City of Light" (La Ville Lumière)\n\nParis is not only the political capital but also the cultural, economic, and educational center of France. Would you like to know more about French geography or culture?`
      } else if (lowerMessage.includes('quadratic') || lowerMessage.includes('equation')) {
        aiResponse = `Quadratic equations are polynomial equations of the second degree. Here's what you need to know:\n\n**Standard Form:**
ax² + bx + c = 0\n
Where a, b, and c are constants, and a ≠ 0\n\n**Methods to Solve:**
1. **Factoring**: Finding two numbers that multiply to ac and add to b
2. **Quadratic Formula**: x = (-b ± √(b²-4ac)) / 2a
3. **Completing the Square**: Rearranging to form a perfect square trinomial\n\n**Example using Quadratic Formula:**
Solve: x² + 5x + 6 = 0
Here, a=1, b=5, c=6
x = (-5 ± √(25-24)) / 2
x = (-5 ± 1) / 2
x = -2 or x = -3\n\n**Real-world Applications:**
- Physics (projectile motion)
- Engineering (structural design)
- Economics (profit optimization)\n\nWould you like me to work through a specific example with you?`
      } else if (lowerMessage.includes('water') && lowerMessage.includes('cycle')) {
        aiResponse = `The water cycle (or hydrological cycle) describes the continuous movement of water on, above, and below Earth's surface. Here are the main stages:\n\n**1. Evaporation**
- Heat from the sun turns water from oceans, lakes, and rivers into water vapor
- Plants also release water vapor through transpiration\n\n**2. Condensation**
- Water vapor rises and cools in the atmosphere
- Forms clouds as tiny water droplets or ice crystals\n\n**3. Precipitation**
- Water falls back to Earth as rain, snow, sleet, or hail
- Occurs when cloud droplets become too heavy to stay airborne\n\n**4. Collection**
- Water collects in oceans, lakes, rivers, and underground aquifers
- Some water is absorbed by plants
- Some water runs off the land surface back to bodies of water\n\n**Why it's important:**
- Distributes fresh water around the planet
- Supports all life on Earth
- Regulates Earth's temperature
- Shapes weather and climate patterns\n\nThe water cycle has been functioning for billions of years and is essential for maintaining life on our planet. Would you like me to explain any part in more detail?`
      } else {
        aiResponse = `I understand you're asking about "${message}". That's a great question! Let me help you understand this topic better.\n\n**Key Points to Consider:**
- This is an important concept in your studies
- Understanding the fundamentals will help you build a strong foundation
- Practice and repetition are key to mastering this subject\n\n**Suggested Approach:**
1. Start with the basic definitions and concepts
2. Work through examples step by step
3. Practice with similar problems
4. Ask questions whenever you're unsure\n\nI'm here to help you learn at your own pace. Would you like me to explain this in a different way, or do you have a more specific question about this topic?`
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiMessage])
    }, 1500)
  }

  const toggleListening = () => {
    setIsListening(!isListening)
    // Simulate voice recognition
    if (!isListening) {
      // Simulate voice recognition after 2 seconds
      setTimeout(() => {
        const sampleQuestions = [
          'Can you help me with algebra?',
          'Explain photosynthesis to me',
          'What is the capital of France?',
          'How do I solve quadratic equations?',
          'Tell me about the water cycle'
        ]
        const randomQuestion = sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)]
        setMessage(randomQuestion)
        setIsListening(false)
        
        // Auto-send the recognized question
        setTimeout(() => {
          handleSendMessage()
        }, 500)
      }, 2000)
    }
  }

  const toggleSpeaking = () => {
    setIsSpeaking(!isSpeaking)
    // Simulate text-to-speech
    if (!isSpeaking && messages.length > 0) {
      const lastAiMessage = messages.filter(m => m.type === 'ai').pop()
      if (lastAiMessage) {
        // Simulate speaking for 3 seconds
        setTimeout(() => {
          setIsSpeaking(false)
        }, 3000)
      }
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Student Dashboard</h1>
              <p className="text-sm text-gray-600 dark:text-gray-300">Welcome back! Ready to learn?</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Grade 8</Badge>
            <Badge variant="outline">Student</Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {/* Left Sidebar - Progress and Quick Actions */}
          <div className="space-y-6 lg:col-span-1 xl:col-span-1">
            {/* Subject Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Subject Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {subjects.map((subject, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{subject.subject}</span>
                      <span className="text-xs text-gray-500">{subject.mastery}%</span>
                    </div>
                    <Progress value={subject.mastery} className="h-2" />
                    <p className="text-xs text-gray-500">Last studied: {subject.lastStudied}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline" onClick={() => window.location.href = '/test'}>
                  <BookOpen className="w-4 h-4 mr-2" />
                  Take Weekly Test
                </Button>
                <Button className="w-full justify-start" variant="outline" onClick={() => window.location.href = '/learning-path'}>
                  <Target className="w-4 h-4 mr-2" />
                  View Learning Path
                </Button>
                <Button className="w-full justify-start" variant="outline" onClick={() => window.location.href = '/reports'}>
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Progress Report
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content - AI Teacher */}
          <div className="lg:col-span-2 xl:col-span-2">
            <Card className="h-[600px] flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    AI Teacher
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant={isSpeaking ? "default" : "outline"}
                      onClick={toggleSpeaking}
                    >
                      {isSpeaking ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    </Button>
                    <Button
                      size="sm"
                      variant={isListening ? "destructive" : "outline"}
                      onClick={toggleListening}
                    >
                      {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>
                  Ask questions, get explanations, and receive personalized help
                </CardDescription>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col">
                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] sm:max-w-[70%] md:max-w-[80%] rounded-lg px-4 py-2 ${
                            msg.type === 'user'
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'
                          }`}
                        >
                          <p className="text-sm">{msg.content}</p>
                          <p className={`text-xs mt-1 ${
                            msg.type === 'user' ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                          }`}>
                            {formatTime(msg.timestamp)}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                <div className="flex gap-2 mt-4">
                  <Input
                    placeholder="Ask your question here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    disabled={isListening}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} disabled={!message.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>

                {isListening && (
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-red-600">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      Listening... Speak now
                    </div>
                    <div className="text-xs text-gray-500">
                      Try saying: "Help me with algebra", "Explain photosynthesis", or "What is the capital of France?"
                    </div>
                  </div>
                )}
                
                {isSpeaking && (
                  <div className="mt-2 flex items-center gap-2 text-sm text-blue-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    Speaking AI response...
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <BookOpen className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="font-medium">Mathematics Test</p>
                  <p className="text-sm text-gray-600">Completed • Score: 85%</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <GraduationCap className="w-8 h-8 text-green-600" />
                <div>
                  <p className="font-medium">Science Chapter</p>
                  <p className="text-sm text-gray-600">In Progress • 60% Complete</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <Brain className="w-8 h-8 text-purple-600" />
                <div>
                  <p className="font-medium">AI Teacher Session</p>
                  <p className="text-sm text-gray-600">2 hours ago • 15 questions</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}