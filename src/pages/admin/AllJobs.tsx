import React from "react";
import { Link, useNavigate } from "react-router-dom";

import { message, Table } from "antd";
import { useEffect } from "react";
import {
  changeJobStatusFromAdmin,
  deleteJobById,
  editJobDetails,
  getAllJobs,
} from "../../apis/jobs";
import { HideLoading, ShowLoading } from "../../redux/alertSlice";
import PageTitle from "../../components/PageTitle";
import { useAppDispatch } from "../../redux/hooks";
import { getErrorMessage } from "../../utils/errors";
import type { ColumnsType } from "antd/es/table";
import { Job, Status } from "../../types";

function AllJobs() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [data, setData] = React.useState<Job[]>([]);
  const getData = async () => {
    try {
      dispatch(ShowLoading());
      const response = await getAllJobs();
      if (response.success) {
        setData(response.data);
      }
      dispatch(HideLoading());
    } catch (error) {
      dispatch(HideLoading());
      message.error(getErrorMessage(error));
    }
  };
  const deleteJob = async (id: string) => {
    try {
      dispatch(ShowLoading());

      const response = await deleteJobById(id);
      if (response.success) {
        getData();
      }
      dispatch(HideLoading());
    } catch (error) {
      dispatch(HideLoading());
      message.error(getErrorMessage(error));
    }
  };

  const changeStatus = async (jobData: Job, status: Status) => {
    try {
      dispatch(ShowLoading());

      const response = await changeJobStatusFromAdmin({
        ...jobData,
        status,
      });
      if (response.success) {
        getData();
      }
      dispatch(HideLoading());
    } catch (error) {
      dispatch(HideLoading());
      message.error(getErrorMessage(error));
    }
  };
  const columns: ColumnsType<Job> = [
    {
      title: "Title",
      dataIndex: "title",
    },
    {
      title: "Company",
      dataIndex: "company",
    },
    {
      title: "Posted On",
      dataIndex: "postedOn",
    },
    {
      title: "Last Date to Apply",
      dataIndex: "lastDateToApply",
    },
    {
      title: "Status",
      dataIndex: "status",
    },
    {
      title: "Action",
      dataIndex: "action",
      render: (text, record) => (
        <div className="d-flex gap-2 align-items-center">
          <i
            className="ri-delete-bin-line"
            onClick={() => deleteJob(record.id)}
          ></i>
          {record.status === "approved" && (
            <span
              className="underline"
              onClick={() => changeStatus(record, "rejected")}
            >
              Reject
            </span>
          )}

          {(record.status === "pending" || record.status === "rejected") && (
            <span
              className="underline"
              onClick={() => changeStatus(record, "approved")}
            >
              Approve
            </span>
          )}
        </div>
      ),
    },
  ];

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between">
        <PageTitle title="All Jobs" />
        <button
          className="primary-outlined-btn"
          onClick={() => navigate("/posted-jobs/new")}
        >
          New Job
        </button>
      </div>

      <Table columns={columns} dataSource={data} />
    </div>
  );
}

export default AllJobs;
