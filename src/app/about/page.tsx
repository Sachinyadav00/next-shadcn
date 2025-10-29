import { Button } from '@/components/ui/button'
import React from 'react'

const page = () => {
    return (
        <div className='w-full h-screen flex flex-col justify-center items-center gap-y-3'>
            <Button  size="lg"  variant="default"  >Click Here</Button>
            <Button  size="lg"  variant="destructive"  >Outline Here</Button>
            <Button  size="lg"  variant="ghost"  >Ghost Here</Button>
            <Button  size="lg"  variant="link"  >Link Here</Button>
            <Button  size="lg"  variant="outline"  >Outline Here</Button>
            <Button  size="lg"  variant="secondary"  >Secondary Here</Button>
        </div>
    )
}

export default page