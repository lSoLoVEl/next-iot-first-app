import React from 'react'

interface PageParams {
  // ใน Next.js 15 params ต้องเป็น Promise
  params: Promise<{
    teaId: string;
    teaName: string;
  }>;
}

// 1. ใส่ async หน้า function
export default async function Teacher({ params }: PageParams) {
  
  // 2. ใช้ await เพื่อดึงค่าจาก params
  const { teaId,teaName } = await params;

  return (
    <>
      <h1 className='text-center font-bold text-2xl'>Welcome to SAU</h1>
      <h3 className='text-lg'>
        ID: {teaId}
        <br />
        Name:{teaName}
      </h3>
      <hr className='my-4' />
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
        Inventore quis ipsum velit, sint incidunt deleniti fuga.
      </p>
    </>
  )
}