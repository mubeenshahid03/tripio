import React, { useState } from "react";
import {
    Container,
    Typography,
    Box,
    Grid,
    ToggleButton,
    ToggleButtonGroup,
    Button,
    CircularProgress
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthAPI } from "../../../axios";

const Interest = () => {
    const navigate = useNavigate();
    const { state } = useLocation();
    const user_id = state?.user_id;

    const [selectedInterests, setSelectedInterests] = useState([]);
    const [error, setError] = useState("");
     const [InProgress, setInProgress] = useState(false);
     
    const interestData = [
        { label: "Drawing and painting", value: "drawing_and_painting" },
        { label: "Photography", value: "photography" },
        { label: "Graphic design", value: "graphic_design" },
        { label: "Writing", value: "writing" },
        { label: "Crafting", value: "crafting" },
        { label: "DIY projects", value: "diy_projects" },
        { label: "Playing musical instruments", value: "playing_musical_instruments" },
        { label: "Singing and vocal training", value: "singing_and_vocal_training" },
        { label: "Music production and mixing", value: "music_production_and_mixing" },
        { label: "Acting and theater performance", value: "acting_and_theater_performance" },
        { label: "Luxury Travel", value: "luxury_travel" },
        { label: "Nature", value: "nature" },
        { label: "Dancing", value: "dancing" },
        { label: "Fitness", value: "fitness" },
        { label: "Cycling", value: "cycling" },
        { label: "Sports", value: "sports" },
        { label: "Running and jogging", value: "running_and_jogging" },
        { label: "Swimming", value: "swimming" },
        { label: "Yoga and Pilates", value: "yoga_and_pilates" },
        { label: "Weightlifting and strength training", value: "weightlifting_and_strength_training" },
    ];

    const handleToggle = (event, newInterests) => {
        if (newInterests.length <= 5) {
            setSelectedInterests(newInterests);
            setError("");
        }
    };

    const handleSubmit = () => {
        setInProgress(true)
        if (selectedInterests.length < 5) {
            setError("Please select at least five interests.");
            setInProgress(false)
            return;
        }

        const data ={
            user_id: user_id,
            interest: selectedInterests
        }

        if (user_id && data) {
            AuthAPI.updateUser(data)
                .then((res) => {
                    console.log(res, 'res');
                    setInProgress(false);
                    if (res.code == 200) {
                        navigate("/auth/personal-details", { state: { user_id: res?.data?.userObject?._id } })
                    } else {
                        setInProgress(false);
                    }
                })
                .catch((err) => {
                    console.log(err);
                    setInProgress(false);
                });
        }

    };

    const handleSkip = () => {
        navigate("/auth/personal-details");
    };

    return (
        <Grid container sx={{ height: "100%" }}>
            <Grid
                item
                md={12}
                sm={12}
                xs={12}
                sx={{
                    height: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Container
                    maxWidth="md"
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        borderRadius: "12px",
                        border: "1px solid",
                        borderColor: "primary.grey",
                        p: 5,
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            flexFlow: "column",
                            width: { md: "90%", xs: "100%" },
                            marginX: "auto",
                            justifyContent: "center",
                        }}
                    >
                        <Typography
                            component="h3"
                            variant="h3"
                            sx={{
                                color: "#4fd1c5",
                                fontSize: "32px",
                                fontWeight: 600,
                                textAlign: "center",
                                paddingBottom: "1rem",
                            }}
                        >
                            Select Upto Five Interests
                        </Typography>

                        <Typography
                            sx={{
                                color: "primary.black",
                                fontSize: "14px",
                                textAlign: "center",
                                marginBottom: "1.5rem",
                            }}
                        >
                            Please select interest types so that you enjoy our system.
                        </Typography>

                        <Box sx={{ p: 4 }}>
                            <ToggleButtonGroup
                                value={selectedInterests}
                                onChange={handleToggle}
                                aria-label="interest selection"
                            >
                                <Grid container spacing={2}>
                                    {interestData.map((interest) => (
                                        <Grid item key={interest.value}>
                                            <ToggleButton
                                                value={interest.value}
                                                aria-label={interest.label}
                                                sx={{
                                                    width: "max-content",
                                                    whiteSpace: "normal",
                                                    textAlign: "center",
                                                    height: "auto",
                                                    border: "1px solid",
                                                    borderColor: "primary.grey",
                                                    borderRadius: "40px",
                                                }}
                                            >
                                                {interest.label}
                                            </ToggleButton>
                                        </Grid>
                                    ))}
                                </Grid>
                            </ToggleButtonGroup>

                            {error && (
                                <Typography
                                    sx={{ color: "red", mt: 2, textAlign: "center" }}
                                >
                                    {error}
                                </Typography>
                            )}

                            <Box mt={4} display="flex" justifyContent="space-between">
                                <Button variant="outlined-red" onClick={handleSkip}>
                                    Skip
                                </Button>
                                <Button variant="contained"
                                 disableElevation={true}
                                    fullWidth={true}
                                    disabled={InProgress}
                                     onClick={handleSubmit}>
                                    {InProgress ? (
                                        <CircularProgress size={30} sx={{ color: "white" }} />
                                    ) : (
                                        "Submit"
                                    )}
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                </Container>
            </Grid>
        </Grid>
    );
};

export default Interest;
