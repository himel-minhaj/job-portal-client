import React, { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import { Link } from "react-router-dom";

const MyPostedJobs = () => {
  const { user } = useAuth();
  const [myPostedJobs, setMyPostedJobs] = useState([]);
  useEffect(() => {
    fetch(
      `https://job-portal-server-seven-gilt.vercel.app/jobs?email=${user.email}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setMyPostedJobs(data);
      });
  }, [user.email]);
  return (
    <div className="mb-5">
      <h1>MyPostedJobs : {myPostedJobs.length}</h1>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Job Title</th>
              <th>Job applicationDeadline</th>
              <th>application Count</th>
              <th>Application</th>
            </tr>
          </thead>
          <tbody>
            {myPostedJobs.map((job, idx) => (
              <tr key={idx} className="bg-base-200">
                <th>{idx + 1}</th>
                <td>{job.title}</td>
                <td>{job.applicationDeadline}</td>
                <td>{job.applicationCount}</td>
                <td>
                  <Link to={`/ViewApplications/${job._id}`}>
                    <button className="btn btn-link">View Applications</button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyPostedJobs;
