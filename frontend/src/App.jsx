import React, { useState } from 'react'
import { Input, Button, message } from 'antd'
import { SwapOutlined, CopyOutlined } from '@ant-design/icons'
import { Navbar } from './components/Navbar'

const { TextArea } = Input
const API_BASE_URL = 'http://localhost:8000/api'

function App() {
  const [input, setInput] = useState('{"company":"TechCorp","employees":[{"id":1,"name":"Alice"},{"id":2,"name":"Bob"}]}')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState('json-to-toon')
  const [loading, setLoading] = useState(false)

  const convert = async () => {
    if (!input.trim()) {
      message.warning('Enter some data')
      return
    }

    setLoading(true)
    try {
      if (mode === 'json-to-toon') {
        let jsonData
        try {
          jsonData = JSON.parse(input)
        } catch {
          message.error('Invalid JSON input')
          setLoading(false)
          return
        }

        const res = await fetch(`${API_BASE_URL}/json-to-toon`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data: jsonData })
        })
        if (!res.ok) throw new Error('Conversion failed')
        const data = await res.text()
        setOutput(data)
      } else {
        const res = await fetch(`${API_BASE_URL}/toon-to-json`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ toon: input })
        })
        if (!res.ok) throw new Error('Conversion failed')
        const data = await res.text()
        setOutput(data)
      }
      message.success('Converted!')
    } catch (error) {
      message.error(error.message || 'Conversion failed')
    } finally {
      setLoading(false)
    }
  }

  const swap = () => {
    if (!output) {
      message.warning('No output to swap')
      return
    }
    setInput(output)
    setOutput('')
    setMode(mode === 'json-to-toon' ? 'toon-to-json' : 'json-to-toon')
  }

  const copy = (text) => {
    navigator.clipboard.writeText(text)
    message.success('Copied!')
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-40 pb-40 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Title Section */}
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Data Converter</h2>
            <p className="text-gray-600 text-lg">Convert between JSON and TOON formats seamlessly</p>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12 mx-auto max-w-5xl">
          
            {/* Input Panel */}
            <div className="flex flex-col bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="px-8 py-5 bg-gradient-to-r from-blue-50 to-blue-100 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-blue-900">
                  {mode === 'json-to-toon' ? 'Input' : 'Input'} 
                  <span className="text-sm font-normal text-blue-700 ml-2">
                    {mode === 'json-to-toon' ? '(JSON)' : '(TOON)'}
                  </span>
                </h3>
              </div>
              
              <div className="flex-1 p-8 bg-white">
                <TextArea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Paste your data here..."
                  rows={14}
                  className="font-mono text-sm"
                />
              </div>
              
              <div className="px-8 py-5 bg-gray-50 border-t border-gray-200 flex flex-wrap gap-3">
                <Button 
                  type={mode === 'json-to-toon' ? 'primary' : 'default'} 
                  onClick={() => setMode('json-to-toon')}
                  size="small"
                  className="font-medium"
                >
                  JSON → TOON
                </Button>
                <Button 
                  type={mode === 'toon-to-json' ? 'primary' : 'default'} 
                  onClick={() => setMode('toon-to-json')}
                  size="small"
                  className="font-medium"
                >
                  TOON → JSON
                </Button>
                <Button 
                  icon={<CopyOutlined />} 
                  onClick={() => copy(input)}
                  size="small"
                  className="font-medium"
                >
                  Copy
                </Button>
                <Button 
                  onClick={() => { setInput(''); setOutput(''); }} 
                  size="small"
                  className="font-medium"
                >
                  Clear
                </Button>
              </div>
            </div>

            {/* Output Panel */}
            <div className="flex flex-col bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="px-8 py-5 bg-gradient-to-r from-emerald-50 to-emerald-100 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-emerald-900">
                  Output
                  <span className="text-sm font-normal text-emerald-700 ml-2">
                    {mode === 'json-to-toon' ? '(TOON)' : '(JSON)'}
                  </span>
                </h3>
              </div>
              
              <div className="flex-1 p-8 bg-white">
                <TextArea
                  value={output}
                  readOnly
                  placeholder="Your converted data will appear here..."
                  rows={14}
                  className="font-mono text-sm bg-gray-50 cursor-not-allowed"
                />
              </div>
              
              <div className="px-8 py-5 border-t border-gray-200 bg-gray-50">
                <Button 
                  icon={<CopyOutlined />} 
                  onClick={() => copy(output)}
                  disabled={!output}
                  block
                  size="small"
                  className="font-medium"
                >
                  Copy Output
                </Button>
              </div>
            </div>
          </div>

          {/* Action Buttons Section */}
          <div className="flex justify-center items-center gap-6">
            <Button
              type="primary"
              size="large"
              onClick={convert}
              loading={loading}
              disabled={!input.trim()}
              className="px-8 h-12 text-base font-semibold rounded-lg"
            >
              Convert
            </Button>
            <div className="w-px h-8 bg-gray-300"></div>
            <Button
              size="large"
              icon={<SwapOutlined />}
              onClick={swap}
              disabled={!output}
              className="px-8 h-12 text-base font-semibold rounded-lg"
            >
              Swap Direction
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
