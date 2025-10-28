import React, { useState, useEffect } from "react";
import { Box, Typography, Button, IconButton } from "@mui/material";
import { Delete, Edit as EditIcon } from "@mui/icons-material";
import GlobalTable from "../../../../components/table/GlobalTable";
import CreateGroupModal from "../components/CreateGroupModal";
import EditGroupModal from "../components/EditGroupModal";
import ConfirmDialog from "../components/ConfirmDialog";
import { GroupsAPI } from "../../../../axios";
import { Image } from "antd";

const Plans = () => {
  const [open, setOpen] = useState(false);
  const [showEditGroup, setShowEditGroup] = useState(false);
  const [isEditingGroup, setIsEditingGroup] = useState(false);
  const [editGroupState, setEditGroupState] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [groupToDelete, setGroupToDelete] = useState(null);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const fetchGroups = async (page = 1, limit = 10) => {
    try {
      setLoading(true);
      const response = await GroupsAPI.getGroupsByUser({ page, limit });
      console.log("Groups response:", response);

      if (response.code === 200) {
        const groupsData = response?.data?.data;
        setGroups(groupsData);
        setPagination(
          response.pagination || {
            total: groupsData.length,
            page,
            limit,
            totalPages: Math.ceil(groupsData.length / limit),
          }
        );
      } else {
        console.error("Error fetching groups:", response.message);
        setGroups([]);
      }
    } catch (error) {
      console.error("Error fetching groups:", error);
      setGroups([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGroups(pagination.page, pagination.limit);
  }, [pagination.page, pagination.limit]);

  const handlePageChange = (newPage) => {
    fetchGroups(newPage, pagination.limit);
  };

  const handleRowsPerPageChange = (newLimit) => {
    fetchGroups(1, newLimit);
  };

  const handleEditGroup = (group) => {
    setEditGroupState(group);
    setShowEditGroup(true);
  };

  const handleDelete = (group) => {
    setGroupToDelete(group);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    try {
      setLoading(true);
      const response = await GroupsAPI.deleteGroup(groupToDelete._id);

      if (response.code === 200) {
        console.log("Group deleted successfully:", groupToDelete);
        fetchGroups(pagination.page, pagination.limit);
      } else {
        console.error("Error deleting group:", response.message);
      }
    } catch (error) {
      console.error("Error deleting group:", error);
    } finally {
      setLoading(false);
      setShowDeleteDialog(false);
      setGroupToDelete(null);
    }
  };

  const columns = [
    {
      title: "Image",
      key: "image",
      dataIndex: "image",
      render: (_, data) =>
        data.image ? (
          <Image
            width={50}
            src={data.image.startsWith('http') ? data.image : `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${data.image}`}
            alt={data.name}
            style={{ borderRadius: "8px" }}
            preview={true}
          />
        ) : (
          <Box width={50} height={50} bgcolor="#f0f0f0" borderRadius="8px" />
        ),
    },
    {
      title: "Name",
      key: "name",
      dataIndex: "name",
      render: (_, data) => (
        <Typography fontWeight={600}>{data.name}</Typography>
      ),
    },
    {
      title: "Age",
      key: "age",
      dataIndex: "age",
    },
    {
      title: "Gender",
      key: "gender",
      dataIndex: "gender",
    },
    {
      title: "Interests",
      key: "interests",
      dataIndex: "interests",
      render: (_, data) => (
        <Box display="flex" flexWrap="wrap" gap={1}>
          {data.interests &&
            data.interests.map((tag, index) => (
              <Typography
                key={index}
                sx={{
                  background: "#f0f0f0",
                  px: 1,
                  py: 0.5,
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              >
                {tag}
              </Typography>
            ))}
        </Box>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, data) => (
        <>
          <IconButton
            variant="outlined"
            size="small"
            onClick={() => handleEditGroup(data)}
          >
            <EditIcon fontSize="small" sx={{ color: "#4fd1c5" }} />
          </IconButton>
          <IconButton
            variant="outlined"
            size="small"
            onClick={() => handleDelete(data)}
          >
            <Delete fontSize="small" sx={{ color: "red" }} />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h6" fontWeight={600}>
          Plans
        </Typography>
        <Button
          variant="contained"
          sx={{ fontSize: "12px", fontWeight: 400 }}
          onClick={() => setOpen(true)}
        >
          Add Group
        </Button>
      </Box>

      {/* Table with pagination */}
      <GlobalTable
        rows={groups}
        columns={columns}
        isAction={false}
        isPaginate={true}
        loading={loading}
        noDataMessage="No groups found"
        page={pagination.page}
        totalPages={pagination.totalPages}
        rowsPerPage={pagination.limit}
        totalRows={pagination.total}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleRowsPerPageChange}
      />

      <CreateGroupModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={(data) => {
          console.log("Group created:", data);
          fetchGroups(pagination.page, pagination.limit);
          setOpen(false);
        }}
      />

      <EditGroupModal
        open={showEditGroup}
        onClose={() => setShowEditGroup(false)}
        group={editGroupState}
        onSubmit={(data) => {
          console.log("Group updated:", data);
          fetchGroups(pagination.page, pagination.limit);
          setShowEditGroup(false);
        }}
        InProgress={isEditingGroup}
        setInProgress={(value) => setIsEditingGroup(value)}
      />

      <ConfirmDialog
        open={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={confirmDelete}
        title="Delete Group"
        description={`Are you sure you want to delete the group "${groupToDelete?.name}"?`}
      />
    </>
  );
};

export default Plans;
