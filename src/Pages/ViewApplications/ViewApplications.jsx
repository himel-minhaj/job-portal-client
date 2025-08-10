import React from "react";
import { useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";

const ViewApplications = () => {
  const Applications = useLoaderData();
  const handlestatusUpdate = (e, id) => {
    console.log(e.target.value, id);
    const data = {
      status: e.target.value,
    };
    fetch(
      `https://job-portal-server-seven-gilt.vercel.app/job-Applications/${id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    )
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (data.modifiedCount) {
          Swal.fire({
            title: "Update success",
            icon: "success",
            draggable: true,
          });
          //  navigate("/MyApplycations");
        }
      });
  };
  return (
    <div>
      <h1>application for this job : {Applications.length}</h1>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>indx</th>
              <th>Email</th>
              <th>status</th>
              <th>update status</th>
            </tr>
          </thead>
          <tbody>
            {Applications.map((App, idx) => (
              <tr key={App._id} className="bg-base-200">
                <th>{idx + 1}</th>
                <td>{App.applicant_email}</td>
                <td>{App.status}</td>
                <td>
                  <select
                    //application id ta o lagbe ,nahole kar ta update korchi buja jabe nah
                    //kon id walar status update kortechi oita jana jabe
                    onChange={(e) => handlestatusUpdate(e, App._id)}
                    defaultValue={App.status || "change status"}
                    className="select select-bordered select-xs w-full max-w-xs"
                  >
                    <option disabled>change status</option>
                    <option>under review</option>
                    <option>set interview</option>
                    <option>Hired</option>
                    <option>rejected</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewApplications;
