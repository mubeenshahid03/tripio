import React, { useState } from 'react';
import { Container, Typography, Box, Grid, ToggleButton, ToggleButtonGroup, Button, CircularProgress } from '@mui/material';
import { UserAPI } from '../../../../axios';
import InputField from '../../../../components/InputField/InputField';
import { useSelector, useDispatch } from 'react-redux';
import { setUser } from '../../../../features/authSlice';

const UpdateInterest = () => {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user);
  const [selectedInterests, setSelectedInterests] = useState(user?.interest || []);
  const [error, setError] = useState('');
  const [inProgress, setInProgress] = useState(false);

  const interestData = [
    { label: 'Drawing and painting', value: 'drawing_and_painting' },
    { label: 'Photography', value: 'photography' },
    { label: 'Graphic design', value: 'graphic_design' },
    { label: 'Writing', value: 'writing' },
    { label: 'Crafting', value: 'crafting' },
    { label: 'DIY projects', value: 'diy_projects' },
    { label: 'Playing musical instruments', value: 'playing_musical_instruments' },
    { label: 'Singing and vocal training', value: 'singing_and_vocal_training' },
    { label: 'Music production and mixing', value: 'music_production_and_mixing' },
    { label: 'Acting and theater performance', value: 'acting_and_theater_performance' },
    { label: 'Luxury Travel', value: 'luxury_travel' },
    { label: 'Nature', value: 'nature' },
    { label: 'Dancing', value: 'dancing' },
    { label: 'Fitness', value: 'fitness' },
    { label: 'Cycling', value: 'cycling' },
    { label: 'Sports', value: 'sports' },
    { label: 'Running and jogging', value: 'running_and_jogging' },
    { label: 'Swimming', value: 'swimming' },
    { label: 'Yoga and Pilates', value: 'yoga_and_pilates' },
    { label: 'Weightlifting and strength training', value: 'weightlifting_and_strength_training' },
  ];

  const handleToggle = (event, newInterests) => {
    if (newInterests.length <= 5) {
      setSelectedInterests(newInterests);
      setError('');
    } else {
      setError('You can select up to 5 interests only.');
    }
  };

  const handleSubmit = () => {
    setInProgress(true);
    if (selectedInterests.length < 5) {
      setError('Please select at least five interests.');
      setInProgress(false);
      return;
    }

    const data = {
      interest: selectedInterests
    };

    UserAPI.updateUserInterests(data)
      .then((res) => {
        console.log(res, 'res');
        setInProgress(false);
        if (res.code === 200) {
          dispatch(setUser(res.data));
          setError('');
          setSelectedInterests(res.data.interest);
        } else {
          setInProgress(false);
        }
      })
      .catch((err) => {
        console.log(err);
        setInProgress(false);
      });
  };

  return (
    <Container maxWidth="md" sx={{ p: 5 }}>
      <Typography variant="h4" sx={{ mb: 3, textAlign: 'center', fontWeight: 600, color: 'primary.black', fontSize: 24 }}>
        Update Your Interests
      </Typography>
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
                  width: 'max-content',
                  whiteSpace: 'normal',
                  textAlign: 'center',
                  height: 'auto',
                  border: '1px solid',
                  borderColor: 'primary.grey',
                  borderRadius: '40px',
                }}
                disabled={
                  selectedInterests.length === 5 && !selectedInterests.includes(interest.value)
                }
              >
                {interest.label}
              </ToggleButton>
            </Grid>
          ))}
        </Grid>
      </ToggleButtonGroup>

      {error && (
        <Typography sx={{ color: 'red', mt: 2, textAlign: 'center' }}>
          {error}
        </Typography>
      )}

      <Box mt={4} display="flex" justifyContent="center">
        <Button
          variant="contained"
          disableElevation
          disabled={inProgress}
          onClick={handleSubmit}
        >
          {inProgress ? (
            <CircularProgress size={30} sx={{ color: 'white' }} />
          ) : (
            'Update Interests'
          )}
        </Button>
      </Box>
    </Container>
  );
};

export default UpdateInterest;