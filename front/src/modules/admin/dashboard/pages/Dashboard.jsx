import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  CircularProgress
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { GroupsAPI } from "../../../../axios";
import { useSelector } from "react-redux";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const [groups, setGroups] = useState({
    totalGroup: [],
    createdByMe: [],
    joinedByMe: []
  });
  const [loading, setLoading] = useState(true);

  const fetchGroups = async () => {
    try {
      setLoading(true);
      const response = await GroupsAPI.getAllGroups({ page: 1, limit: 500 });

      if (response.code === 200) {
        setGroups({
          totalGroup: response?.data?.totalGroups || [],
          createdByMe: response?.data?.createdByMe || [],
          joinedByMe: response?.data?.joinedByMe || []
        });
      }
    } catch (error) {
      console.error("Error fetching groups:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  const totalFriends = 0;

  const statsCardData = [
    {
      title: "Total Groups",
      value:
        groups.totalGroup.length < 10
          ? `0${groups.totalGroup.length}`
          : groups.totalGroup.length
    },
    {
      title: "Groups I Created",
      value:
        groups.createdByMe.length < 10
          ? `0${groups.createdByMe.length}`
          : groups.createdByMe.length
    },
    {
      title: "Groups I Joined",
      value:
        groups.joinedByMe.length < 10
          ? `0${groups.joinedByMe.length}`
          : groups.joinedByMe.length
    },
    {
      title: "Total Friends",
      value: totalFriends < 10 ? `0${totalFriends}` : totalFriends
    }
  ];

  const handleJoinGroup = async (groupId) => {
    const group = groups.totalGroup.find((g) => g._id === groupId);
    if (group?.room?.participants?.includes(user?._id)) {
      navigate("/chat/all");
      return;
    }

    const response = await GroupsAPI.joinGroup(groupId);
    if (response.code === 200) {
      fetchGroups();
      navigate("/chat/all");
    } else {
      console.error("Error joining group:", response.data);
    }
  };

  const renderGroupCard = (group) => (
    <Grid item xs={12} sm={6} md={4} key={group._id}>
      <Box
        sx={{
          backgroundColor: "#fff",
          borderRadius: "10px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          height: "100%"
        }}
      >
        <img
          src={`${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${group.image}`}
          alt={group.title || group.name}
          style={{
            width: "100%",
            height: "200px",
            objectFit: "cover"
          }}
        />
        <Box sx={{ p: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>
              {group.title || group.name}
            </Typography>
            {group.joined ? (
              <Typography
                sx={{
                  fontWeight: 500,
                  cursor: "pointer",
                  color: "#38b2ac",
                  fontSize: "13px"
                }}
                onClick={() => navigate("/chat/all")}
              >
                Go to Chat
              </Typography>
            ) : (
              <Typography
                sx={{
                  fontWeight: 500,
                  cursor: "pointer",
                  color: "#38b2ac",
                  fontSize: "13px"
                }}
                onClick={() => handleJoinGroup(group._id)}
              >
                Join Group
              </Typography>
            )}
          </Box>
          <Typography
            sx={{ fontSize: "14px", color: "#555", mb: 1 }}
            dangerouslySetInnerHTML={{
              __html:
                (group.about || group.description || "").substring(0, 300)
            }}
          />
          <Typography sx={{ fontSize: "13px", color: "#888" }}>
            {(group.room?.participants?.length || 0)} members
          </Typography>
        </Box>
      </Box>
    </Grid>
  );

  return (
    <Box sx={{ width: "100%", padding: "1rem" }}>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Dashboard
      </Typography>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {/* Stats Cards */}
          <Grid container spacing={2} mb={4}>
            {statsCardData.map((stat, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Box
                  sx={{
                    backgroundColor: "#FAF9FF",
                    border: "1px solid #4fd1c5",
                    borderRadius: "10px",
                    padding: "1rem",
                    height: "100%"
                  }}
                >
                  <Typography sx={{ fontSize: "16px", color: "#252526" }}>
                    {stat.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: "28px",
                      color: "#252526"
                    }}
                  >
                    {stat.value}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* Groups I Created */}
          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2
              }}
            >
              <Typography sx={{ fontSize: "18px", fontWeight: 600 }}>
                Groups I Have Created
              </Typography>
              <Typography
                sx={{ fontWeight: 500, cursor: "pointer" }}
                onClick={() => navigate("/admin/plans")}
              >
                View All
              </Typography>
            </Box>

            <Grid container spacing={2}>
              {groups.createdByMe.length === 0 ? (
                <Grid item xs={12}>
                  <Box
                    sx={{
                      backgroundColor: "#f9fafb",
                      border: "1px dashed #4fd1c5",
                      borderRadius: "10px",
                      p: 4,
                      textAlign: "center"
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "20px",
                        fontWeight: 600,
                        color: "#4fd1c5",
                        mb: 1
                      }}
                    >
                      You haven't created any groups yet.
                    </Typography>
                    <Typography sx={{ fontSize: "16px", color: "#888" }}>
                      Start by creating your first group to connect with others.
                    </Typography>
                  </Box>
                </Grid>
              ) : (
                groups.createdByMe.map(renderGroupCard)
              )}
            </Grid>
          </Box>

          {/* Groups I Joined */}
          <Box mt={4}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2
              }}
            >
              <Typography sx={{ fontSize: "18px", fontWeight: 600 }}>
                Groups I Have Joined
              </Typography>
              <Typography
                sx={{ fontWeight: 500, cursor: "pointer" }}
                onClick={() => navigate("/admin/plans")}
              >
                View All
              </Typography>
            </Box>

            <Grid container spacing={2}>
              {groups.joinedByMe.length === 0 ? (
                <Grid item xs={12}>
                  <Box
                    sx={{
                      backgroundColor: "#f9fafb",
                      border: "1px dashed #4fd1c5",
                      borderRadius: "10px",
                      p: 4,
                      textAlign: "center"
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "20px",
                        fontWeight: 600,
                        color: "#4fd1c5",
                        mb: 1
                      }}
                    >
                      You haven't joined any groups yet.
                    </Typography>
                    <Typography sx={{ fontSize: "16px", color: "#888" }}>
                      Join a group to start collaborating and chatting.
                    </Typography>
                  </Box>
                </Grid>
              ) : (
                groups.joinedByMe.map(renderGroupCard)
              )}
            </Grid>
          </Box>

          {/* All Groups */}
          <Box mt={4}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2
              }}
            >
              <Typography sx={{ fontSize: "18px", fontWeight: 600 }}>
                All Groups
              </Typography>
              <Typography
                sx={{ fontWeight: 500, cursor: "pointer" }}
                onClick={() => navigate("/admin/plans")}
              >
                View All
              </Typography>
            </Box>

            <Grid container spacing={2}>
              {groups.totalGroup.length === 0 ? (
                <Grid item xs={12}>
                  <Box
                    sx={{
                      backgroundColor: "#f9fafb",
                      border: "1px dashed #4fd1c5",
                      borderRadius: "10px",
                      p: 4,
                      textAlign: "center"
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "20px",
                        fontWeight: 600,
                        color: "#4fd1c5",
                        mb: 1
                      }}
                    >
                      No groups have been created yet.
                    </Typography>
                    <Typography sx={{ fontSize: "16px", color: "#888" }}>
                      Be the first to create a group and invite others to join.
                    </Typography>
                  </Box>
                </Grid>
              ) : (
                groups.totalGroup.map(renderGroupCard)
              )}
            </Grid>
          </Box>
        </>
      )}
    </Box>
  );
};

export default Dashboard;
