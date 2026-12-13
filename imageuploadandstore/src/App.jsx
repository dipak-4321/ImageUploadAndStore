import { Upload } from 'lucide-react';
import {ToastContainer , toast} from 'react-toastify'
import { imagestore } from './Store/imagestore';
import { Trash } from 'lucide-react';

const Max_Size = (5*1024*1024)

const App = () => {
    const {images ,setImage ,deleteImage}  = imagestore()
    const chooseFile = (e)=>{
    const input = e.target 
    const file = input.files[0]
    if(!file.type.startsWith("image/"))
      return toast.error("please choose only image",{position:'top-center'})
    if(file.size > Max_Size)
      return toast.error("file size should be less than 5MB",{position:'top-center'})
    console.log(file)
  

  const filereader = new FileReader()
  filereader.readAsDataURL(file)
  filereader.onload = ()=>{
    console.log(filereader.result)
    setImage({
      id : Date.now(),
      name : file.name,
      createdAt : new Date() ,
      size : file.size,
      binary : filereader.result
    })
  }
}
  const downloadfun = (item)=>{
    const a = document.createElement('a')
    a.href = item.binary
    a.download = item.name
    a.click()
    a.remove()
  }
  return (
    <div className='bg-slate-900 min-h-screen text-center text-white p-2'>
      <h1 className='md:text-4xl text-2xl font-bold'>🌄 Image Storage</h1>
      <button className='relative bg-[linear-gradient(131deg,#191fc8,#5ac742)]  active:scale-95 hover:border-2 hover:border-blue-500 hover:scale-105 rounded flex flex-col items-center mx-auto my-6 md:h-45 h-25 md:w-140 w-80 justify-center'>
        <Upload size={56} color="#ffffff" strokeWidth={1} />
        <p className='font-medium'>Upload Photo</p>
        <input onChange={chooseFile} type="file" name="" id=""  className='absolute top-0 left-0 h-full w-full opacity-0'/>
      </button>
      <div className='h-full w-full flex gap-8 rounded flex-wrap justify-center'>
      {images.map((item,idx)=>(
        <div key={idx} className='h-67 md:w-70 w-100 rounded-xl overflow-hidden bg-slate-800'>
          <div className='h-full w-full'>
            <img src={item.binary} alt="error" className='h-44 w-full object-cover' />
            <h5 className='text-[14px]'>{item.name}</h5> 
            <h5 className='text-[13px]'>{((item.size)/(1024*1024)).toFixed(1)}Mb</h5> 
            <div className='flex justify-center gap-6 mx-7 my-1'>
              <button className='w-full bg-green-500 py-1 rounded active:scale-105' 
              onClick={()=>downloadfun(item)}
              >Download</button>
              <button 
              onClick={()=>deleteImage(item.id)}
              className='bg-rose-500 p-2 rounded-full active:scale-105'><Trash/></button>
            </div>
          </div>
        </div>
      ))}
      </div>
      <ToastContainer />
    </div>
  )
}

export default App