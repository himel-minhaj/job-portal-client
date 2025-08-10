/* eslint-disable react/prop-types */
import React from "react";
import { BsCurrencyDollar } from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";
import { Link } from "react-router-dom";

const HotJobCard = ({ job }) => {
  const {
    _id,
    title,
    company,
    company_logo,
    requirements,
    description,
    location,
    salaryRange,
  } = job;
  return (
    <div className="card card-compact bg-base-100  shadow-2xl ">
      <div className="flex gap-4 m-2">
        <figure>
          <img className="w-16" src={company_logo} alt="company_logo" />
        </figure>
        <div>
          <h4 className="text-2xl">{company}</h4>
          <p className="flex items-center gap-2">
            <FaLocationDot /> {location}
          </p>
        </div>
      </div>
      <div className="card-body">
        <h2 className="card-title">
          {title}
          <div className="badge badge-secondary">NEW</div>
        </h2>

        <p>{description}</p>
        <div className="flex gap-2 flex-wrap">
          {requirements?.map((skill, idx) => (
            <p
              className="border rounded-md text-center px-2 hover:text-blue-700 hover:bg-gray-400"
              key={idx}
            >
              {" "}
              {skill}
            </p>
          ))}
        </div>
        <div className="card-actions justify-end items-center mt-4">
          <p className="flex items-center">
            {" "}
            <BsCurrencyDollar />
            salary : {salaryRange?.min} - {salaryRange?.max}{" "}
            {salaryRange?.currency}
          </p>
          <Link to={`/jobsDetails/${_id}`}>
            <button className="btn btn-primary">jobsDetails</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotJobCard;
