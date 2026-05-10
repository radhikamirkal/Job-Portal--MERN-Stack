import React, { useEffect } from "react";
import { Button } from "./ui/button";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { useParams } from "react-router-dom";
import axios from "axios";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { setSingleJob } from "@/redux/jobSlice";
import { toast } from "sonner";

const JobDescription = () => {
  const { singleJob } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);
  const isInitiallyApplied =
    singleJob?.applications?.some(
      (application) => application.applicant === user?._id,
    ) || false;
  const [isApplied, setIsApplied] = useState(isInitiallyApplied);
  const params = useParams();
  const dispatch = useDispatch();
  const jobId = params.id;

  const applyJobHandler = async () => {
    try {
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/apply/${jobId}`,
        {},
        {
          withCredentials: true,
        },
      );
      if (res.data.success) {
        setIsApplied(true);
        const updateSingleJob = {
          ...singleJob,
          applications: [
            ...singleJob.applications,
            { applicant: { _id: user?._id } },
          ],
        };
        dispatch(setSingleJob(updateSingleJob));
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      console.log("FULL ERROR:", error);
      console.log("BACKEND RESPONSE:", error?.response?.data);
      const message = error?.response?.data?.message;

      if (message === "you have already applied for this jobs") {
        setIsApplied(true); // 👈 fix UI instantly
      }

      toast.error(error.response.data.message || "Application failed");
    }
  };

  useEffect(() => {
    const fetchSingleJobs = async () => {
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));
          setIsApplied(
            res.data.job.applications.some(
              (application) => application.applicant._id === user?._id,
            ),
          );
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleJobs();
  }, [jobId, dispatch, user?._id]);
  return (
    <div>
      <div className="max-w-7xl mx-auto my-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{singleJob?.title}</h1>
            <div className="flex items-center gap-2 mt-4">
              <Badge className={"text-blue-700 font-bold"} variant="ghost">
                {singleJob?.position}
              </Badge>
              <Badge className={"text-[#f83002] font-bold"} variant="ghost">
                {singleJob?.jobType}
              </Badge>
              <Badge className={"text-[7209b7] font-bold"} variant="ghost">
                {singleJob?.salary} LPA
              </Badge>
            </div>
          </div>
          <Button
            onClick={isApplied ? null : applyJobHandler}
            disabled={isApplied}
            className={`rounded-lg ${isApplied ? "bg-gray-600 cursor-not-allowed" : "bg-[#7209b7] hover:[#7209b8]"}`}
          >
            {isApplied ? "Already Applied" : "Apply Now"}
          </Button>
        </div>
        <h3 className="border-b-2 border-b-gray-300 font-medium py-4">
          Job Description
        </h3>
        <div className="leading-7 my-4">
          <h4 className="font-bold my-1">
            Role:{" "}
            <span className="pl-1 font-normal text-gray-800">
              {singleJob?.title}
            </span>
          </h4>
          <h4 className="font-bold my-1">
            Location:{" "}
            <span className="pl-1 font-normal text-gray-800">
              {singleJob?.location}
            </span>
          </h4>
          <h4 className="font-bold my-1">
            Description{" "}
            <span className="pl-1 font-normal text-gray-800">
              {singleJob?.description}
            </span>
          </h4>
          <h4 className="font-bold my-1">
            Experience:{" "}
            <span className="pl-1 font-normal text-gray-800">
              {singleJob?.experienceLevel}
            </span>
          </h4>
          <h4 className="font-bold my-1">
            Salary:{" "}
            <span className="pl-1 font-normal text-gray-800">
              {singleJob?.salary} LPA
            </span>
          </h4>
          <h4 className="font-bold my-1">
            Job Type:{" "}
            <span className="pl-1 font-normal text-gray-800">
              {singleJob?.jobType}
            </span>
          </h4>
          <h4 className="font-bold my-1">
            Total Applicants:{" "}
            <span className="pl-1 font-normal text-gray-800">
              {singleJob?.applications?.length}
            </span>
          </h4>
          <h4 className="font-bold my-1">
            Date Posted:{" "}
            <span className="pl-1 font-normal text-gray-800">
              {singleJob?.createdAt.split("T")[0]}
            </span>
          </h4>
        </div>
      </div>
    </div>
  );
};

export default JobDescription;
