import { message } from "antd";
import React from "react";
import { getAllJobs } from "../apis/jobs";
import { HideLoading, ShowLoading } from "../redux/alertSlice";
import { useAppDispatch } from "../redux/hooks";
import { getErrorMessage } from "../utils/errors";
import { Job, JobFilters } from "../types";

interface FiltersProps {
  filters: JobFilters;
  setFilters: (filters: JobFilters) => void;
  setData: (jobs: Job[]) => void;
}

function Filters({ filters, setFilters, setData }: FiltersProps) {
  const dispatch = useAppDispatch();

  const filterData = async (filtersTemp: JobFilters) => {
    try {
      dispatch(ShowLoading());
      const response = await getAllJobs(filtersTemp);
      if (response.success) {
        const approvedJobs = response.data.filter(
          (job) => job.status === "approved"
        );
        setData(approvedJobs);
      }
     
      dispatch(HideLoading());
    } catch (error) {
      dispatch(HideLoading());
      message.error(getErrorMessage(error));
    }
  };

  
  return (
    <div>
      <div className="d-flex justify-content-start gap-2">
        <select
          name=""
          id=""
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        >
          <option value="">Location</option>
          <option value="india">India</option>
          <option value="usa">USA</option>
          <option value="uk">UK</option>
        </select>
        <select
          name=""
          id=""
          value={filters.industry}
          onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
        >
          <option value="">Industry</option>
          <option value="it">IT</option>
          <option value="finance">Finance</option>
          <option value="marketing">Marketing</option>
        </select>

        <select
          name=""
          id=""
          value={filters.experience}
          onChange={(e) =>
            setFilters({ ...filters, experience: e.target.value })
          }
        >
          <option value="">Experience</option>
          <option value="0">Fresher</option>
          <option value="1">1 Year</option>
          <option value="2">2 Years</option>
          <option value="3">3</option>
        </select>
        <button className="primary-outlined-btn" onClick={() => {
          filterData({
            location:"",
            industry:"",
            experience:""
        })
         setFilters({
            location:"",
            industry:"",
            experience:""
         })
        }}>
          CLEAR
        </button>
        <button className="primary-contained-btn" onClick={() => filterData(filters)}>
          FILTER
        </button>
      </div>
    </div>
  );
}

export default Filters;
