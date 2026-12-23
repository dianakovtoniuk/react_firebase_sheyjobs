import React from "react";
import { Link, useNavigate } from "react-router-dom";

import { message, Table } from "antd";
import { useEffect } from "react";
import { editJobDetails } from "../../apis/jobs";
import { HideLoading, ShowLoading } from "../../redux/alertSlice";
import PageTitle from "../../components/PageTitle";
import { getAllUsers, updateUserProfile } from "../../apis/users";
import { useAppDispatch } from "../../redux/hooks";
import { getErrorMessage } from "../../utils/errors";
import type { ColumnsType } from "antd/es/table";
import { Status, User } from "../../types";

function Allusers() {
  const dispatch = useAppDispatch();
  const [data, setData] = React.useState<User[]>([]);
  const getData = async () => {
    try {
      dispatch(ShowLoading());
      const response = await getAllUsers();
      if (response.success) {
        setData(response.data);
      }
      dispatch(HideLoading());
    } catch (error) {
      dispatch(HideLoading());
      message.error(getErrorMessage(error));
    }
  };

  const changeStatus = async (id: string, status: Status) => {
    try {
      dispatch(ShowLoading());

      const response = await updateUserProfile({ id, status });
      if (response.success) {
        getData();
      }
      dispatch(HideLoading());
    } catch (error) {
      dispatch(HideLoading());
      message.error(getErrorMessage(error));
    }
  };
  const columns: ColumnsType<User> = [
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "User Id",
      dataIndex: "id",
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
          {record.status === "approved" && (
            <span
              className="underline"
              onClick={() => changeStatus(record.id, "rejected")}
            >
              Reject
            </span>
          )}

          {(record.status === "pending" || record.status === "rejected") && (
            <span
              className="underline"
              onClick={() => changeStatus(record.id, "approved")}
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
        <PageTitle title="All Users" />
      </div>

      <Table columns={columns} dataSource={data} />
    </div>
  );
}

export default Allusers;
