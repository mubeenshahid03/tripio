import React, { useEffect, useState } from 'react';
import GlobalTable from '../../../../components/table/GlobalTable';
import { FeedbackAPI } from '../../../../axios';
import { Image, Rate } from 'antd';
import { Box, Typography } from '@mui/material';

const FeedBack = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      setLoading(true);
      try {
        const response = await FeedbackAPI.getAllFeedback();
        // The backend returns { feedbacks: [...] } or { data: { feedbacks: [...] } }
        let data = response?.feedbacks || response?.data?.feedbacks || response?.data || [];
        setFeedbacks(Array.isArray(data) ? data : []);
      } catch (error) {
        setFeedbacks([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFeedbacks();
  }, []);

  const columns = [
    {
      title: 'User Image',
      key: 'user_image',
      dataIndex: ['user_id', 'image'],
      render: (_, record) => {
        const img = record.user_id?.image;
        return img ? (
          <Image
            width={40}
            src={img.startsWith('http') ? img : `${import.meta.env.VITE_SERVER_BASE_URL}/static/files/${img}`}
            alt={record.user_id?.name}
            style={{ borderRadius: '8px' }}
            preview={true}
          />
        ) : (
          <Box width={40} height={40} bgcolor="#f0f0f0" borderRadius="8px" />
        );
      },
    },
    {
      title: 'User Name',
      key: 'user_name',
      dataIndex: ['user_id', 'name'],
      render: (_, record) => (
        <Typography fontWeight={600}>{record.user_id?.name || '-'}</Typography>
      ),
    },
    {
      title: 'User Email',
      key: 'user_email',
      dataIndex: ['user_id', 'email'],
      render: (_, record) => record.user_id?.email || '-',
    },
    {
      title: 'Stars',
      key: 'stars',
      dataIndex: 'stars',
      render: (_, record) => (
        <Rate disabled value={record.stars || 0} />
      ),
    },
    {
      title: 'Post Name',
      key: 'title',
      dataIndex: ['post_id', 'title'],
      render: (_, record) => record.post_id?.title || '-',
    },
    {
      title: 'Comments',
      key: 'comment',
      dataIndex: 'comment',
      render: (_, record) => record.comment || '-',
    },
  ];

  return (
    <div>
      <Typography variant="h6" fontWeight={600} sx={{ mb: 3 }}>
        Feedback
      </Typography>
      <GlobalTable
        columns={columns}
        rows={feedbacks}
        loading={loading}
        isPaginate={false}
        noDataMessage="No feedback found"
      />
    </div>
  );
};

export default FeedBack;