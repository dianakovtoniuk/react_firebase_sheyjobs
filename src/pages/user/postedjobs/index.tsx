import React from "react";
import { Link, useNavigate } from "react-router-dom";
import PageTitle from "../../../components/PageTitle";
import { HideLoading, ShowLoading } from "../../../redux/alertSlice";
import {
  getPostedJobsByUserId,
  deleteJobById,
  getApplicationsByJobId,
} from "../../../apis/jobs";
import { message, Table } from "antd";
import { useEffect } from "react";
import AppliedCandidates from "./AppliedCandidates";
import { useAppDispatch } from "../../../redux/hooks";
import { getErrorMessage } from "../../../utils/errors";
import { requireSessionUser } from "../../../utils/session";
import type { ColumnsType } from "antd/es/table";
import { Application, Job } from "../../../types";

function PostedJobs() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [data, setData] = React.useState<Job[]>([]);
  const [showAppliedCandidates, setShowAppliedCandidates] =
    React.useState(false);
  const [appiledCandidates, setAppiledCandidates] = React.useState<
    Application[]
  >([]);
  const getData = async () => {
    try {
      dispatch(ShowLoading());
      const user = requireSessionUser();
      const response = await getPostedJobsByUserId(user.id);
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

  const getAppliedCandidates = async (id: string) => {
    try {
      dispatch(ShowLoading());
      const response = await getApplicationsByJobId(id);
      if (response.success) {
        setAppiledCandidates(response.data);
        if(!showAppliedCandidates)
        {
          setShowAppliedCandidates(true);
        }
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
        <div className="d-flex gap-3 align-items-center">
          <span
            className="underline"
            onClick={() => getAppliedCandidates(record.id)}
          >
            candidates
          </span>
          <i
            className="ri-delete-bin-line"
            onClick={() => deleteJob(record.id)}
          ></i>
          <i
            className="ri-pencil-line"
            onClick={() => navigate(`/posted-jobs/edit/${record.id}`)}
          ></i>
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
        <PageTitle title="Posted Jobs" />
        <button
          className="primary-outlined-btn"
          onClick={() => navigate("/posted-jobs/new")}
        >
          New Job
        </button>
      </div>

      <Table columns={columns} dataSource={data} />

      {showAppliedCandidates && (
        <AppliedCandidates
          showAppliedCandidates={showAppliedCandidates}
          setShowAppliedCandidates={setShowAppliedCandidates}
          appiledCandidates={appiledCandidates}
          reloadData={getAppliedCandidates}
        />
      )}
    </div>
  );
}

export default PostedJobs;
