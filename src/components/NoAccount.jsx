import { Mail } from 'lucide-react'
import React from 'react'
import { Card } from './ui/card'

function NoAccount() {
  return (
    <Card className="text-center shadow-lg">
        <Mail className='mx-auto text-gray-400' size={40}/>
        <p className='text-gray-600'>No Gmail accounts added yet</p>
        <p className='text-gray-400'>Add your account above to start tracking</p>
    </Card>
  )
}

export default NoAccount