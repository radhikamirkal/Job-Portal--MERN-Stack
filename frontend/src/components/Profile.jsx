import React, {useState} from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Contact, Mail } from "lucide-react";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";

// const skills=[
//   "React",
//   "Node.js",
//   "Python",
//   "Django",
//   "Machine Learning",
//   "Data Analysis"
// ]
const isResume=true;

const Profile = () => {
    const [open, setOpen]= useState(false);
    const {user} = useSelector((store)=>store.auth);
    
  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8">
        <div className="flex justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-24 w-24">
              <AvatarImage src="https://static.vecteezy.com/system/resources/thumbnails/008/214/517/small/abstract-geometric-logo-or-infinity-line-logo-for-your-company-free-vector.jpg" />
            </Avatar>
            <div>
              <h4 className="font-medium text-xl">{user?.fullname}</h4>
              <p>
                {user?.profile?.bio}
              </p>
            </div>
          </div>
          <Button onClick={()=>setOpen(true)} variant="outline" className="text-right">
            Edit Profile
          </Button>
        </div>
        <div>
          <div className=" flex items-center gap-3">
            <Mail />
            <span>{user?.email}</span>
          </div>

          <div className=" flex items-center gap-3">
            <Contact />
            <span>{user?.phoneNumber}</span>
          </div>
        </div>
        <div className="my-5">
            <h4>Skills</h4>
            {
                user?.profile?.skills.length!==0? user?.profile?.skills.map((item,index)=><Badge key={index}>{item}</Badge>): <p>No skills added</p>
            }
        </div>
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label className="text-md font-bold">resume</Label>
            {
                isResume? <a href={user?.profile?.resume} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">{user?.profile?.resumeOriginalName}</a> : <p>No resume uploaded</p>
            }
        </div>
        
      </div>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl">
            <h4 className="font-bold text-lg my-4">Applied Jobs</h4>
            <AppliedJobTable/>
        </div>
        <UpdateProfileDialog open={open} setOpen={setOpen}/>
    </div>
  );
};

export default Profile;
