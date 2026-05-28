import React from 'react'

const DynamicRoutes = async ({params}: {params: Promise<{slug: string[]}>}) => {
    const {slug} = await params
  return (
    <div>{slug.join("/")}</div>
  )
}

export default DynamicRoutes