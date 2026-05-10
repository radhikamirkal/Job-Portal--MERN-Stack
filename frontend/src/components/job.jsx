import React from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const Job = ({job}) => {
    const navigate = useNavigate();
    //const jobId = "12345"; // This would typically come from props or state
    const daysAgoFunction=(mongodbTime)=>{
        const createdAt = new Date(mongodbTime);
        const currentDate = new Date();
        const timeDifference = currentDate - createdAt;
        return Math.floor(timeDifference / (1000 * 60 * 60 * 24));
        
    }
  return (
    <div className="p-5 rounded-md shadow-xl bg-white border border-gray-100">
      <div className="flex items-center justify-between">
        <p>{daysAgoFunction(job?.createdAt)==0 ? "Today" : `${daysAgoFunction(job?.createdAt)}days ago`}</p>
        <Button variant="outline" className="rounded-full" size="icon">
          <Bookmark />
        </Button>
      </div>

      <div className="flex items-center gap-2 my-2">
        <Button className="p-6" variant="outline" size="icon">
          <Avatar>
            <AvatarImage src="https://static.vecteezy.com/system/resources/thumbnails/008/214/517/small/abstract-geometric-logo-or-infinity-line-logo-for-your-company-free-vector.jpg" />
          </Avatar>
        </Button>
        <div className="leading-tight">
          <h1 className="text-base font-medium m-0">{job?.company?.name}</h1>
          <p className="text-sm text-gray-500 m-0">India</p>
        </div>
      </div>
      <div>
        <h1 className="font-bold text-lg my-2">{job?.title}</h1>
        <p className="text-sm text-gray-600">{job?.description}</p>
      </div>
      <div className='flex items-center gap-2 mt-4'>
                  <Badge className={'text-blue-700 font-bold'} variant='ghost'>1{job?.position}</Badge>
                  <Badge className={'text-[#f83002] font-bold'} variant='ghost'>{job?.jobType}</Badge>
                  <Badge className={'text-[7209b7] font-bold'} variant='ghost'>{job?.salary} LPA</Badge>
              </div>
        <div className="">
            <Button onClick={()=>navigate(`/description/${job?._id}`)} variant="outline">Details</Button>
            <Button className="text-[#7209b7]">Save for Later</Button>
        </div>
    </div>
  );
};

export default Job;
