import React from 'react'
import { Suspense } from 'react'
// import ImagelazyLoading from './components/ImageLazyLoading'
const ImageLazy = React.lazy(() => import("./components/ImageLazyLoading"))
const App1 = () => {
    return (
        <div>
            <Suspense fallback={<div>Loading image....</div>}>
                <ImageLazy />
            </Suspense>
        </div>
    )
}

export default App1