import React from "react";
import { Link, useNavigate } from "react-router-dom";
import PageTitle from "../../components/PageTitle";
import { HideLoading, ShowLoading } from "../../redux/alertSlice";
import {
  getPostedJobsByUserId,
  deleteJobById,
  getApplicationsByUserId,
} from "../../apis/jobs";
import { message, Table } from "antd";
import { useEffect } from "react";
import { useAppDispatch } from "../../redux/hooks";
import { getErrorMessage } from "../../utils/errors";
import { requireSessionUser } from "../../utils/session";
import type { ColumnsType } from "antd/es/table";
import { Application } from "../../types";

function AppliedJobs() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [data, setData] = React.useState<Application[]>([]);
  const getData = async () => {
    try {
      dispatch(ShowLoading());
      const user = requireSessionUser();
      const response = await getApplicationsByUserId(user.id);
      if (response.success) {
        setData(response.data);
      }
      dispatch(HideLoading());
    } catch (error) {
      dispatch(HideLoading());
      message.error(getErrorMessage(error));
    }
  };

  const columns: ColumnsType<Application> = [
    {
      title: "Job",
      dataIndex: "jobTitle",
    },
    {
      title: "Company",
      dataIndex: "company",
    },
    {
      title: "Applied On",
      dataIndex: "appliedOn",
    },
    {
      title: "Status",
      dataIndex: "status",
    },
  ];

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between">
        <PageTitle title="Applied Jobs" />
      </div>

      <Table columns={columns} dataSource={data} />
    </div>
  );
}

export default AppliedJobs;
