import React from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'

const filterData=[
    {
        filterType:"Location",
        array:["Delhi","Mumbai","Bangalore","Hyderabad","Chennai","Pune"]
    },
    {
        filterType:"Industry",
        array:["Frontend Developer","Backend Developer","Data Science","Graphic Designer","Full Stack Developer"]
    },
    {
        filterType:"Job Type",
        array:["Full Time","Part Time","Work From Home"]
    },
    {
        filterType:"Salary Range",
        array:["0-5 LPA","5-10 LPA","10-15 LPA","15-20 LPA","20+ LPA"]
    }

]
const filterCard = () => {
  return (
    <div className='w-full bg-white p-3 rounded-md' >
        <h1 className="text-lg font-bold ">Filter Jobs</h1>
        <hr className='mt-3' />
        <RadioGroup>
            {
                filterData.map((data,index)=>(
                    <div key={index}>
                        <h1 className="text-lg font-bold m-0">{data.filterType}</h1>
                        {
                            data.array.map((item, index)=>{
                                return(
                                    <div key={index} className='flex items-center space-x-2 my-2'>
                                        <RadioGroupItem value={item}  />
                                        <label>{item}</label>
                                    </div>
                                )
                            })
                        }
                    </div>
                ))
            }
        </RadioGroup>
    </div>
  )
}

export default filterCard