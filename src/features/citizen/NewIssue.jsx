import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import MainLayout from '../../components/layout/MainLayout';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { useIssues } from '../../app/store';
import { toast } from 'react-toastify';

const NewIssue = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const { addIssue } = useIssues();
  const navigate = useNavigate();

  const issueTypes = [
    { value: 'pothole', label: 'Pothole' },
    { value: 'garbage', label: 'Garbage Collection' },
    { value: 'lighting', label: 'Street Lighting' },
    { value: 'water', label: 'Water Supply' },
    { value: 'traffic', label: 'Traffic Issue' },
    { value: 'other', label: 'Other' },
  ];

  const priorities = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
  ];

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImages([...images, ...files]);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const newIssue = {
        id: Date.now(),
        ...data,
        images,
        status: 'pending',
        createdAt: new Date().toISOString(),
        reporterId: 1, // Mock user ID
      };

      addIssue(newIssue);
      toast.success('Issue reported successfully!');
      navigate('/citizen/issues');
    } catch (error) {
      toast.error('Failed to report issue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="container-fluid px-2 px-md-4">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <div className="card">
              <div className="card-header">
                <h4 className="mb-0">Report New Issue</h4>
              </div>

              <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Selects */}
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <Select
                        label="Issue Type"
                        options={issueTypes}
                        {...register('type', {
                          required: 'Issue type is required',
                        })}
                        error={errors.type?.message}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <Select
                        label="Priority"
                        options={priorities}
                        {...register('priority', {
                          required: 'Priority is required',
                        })}
                        error={errors.priority?.message}
                      />
                    </div>
                  </div>

                  {/* Title */}
                  <Input
                    label="Title"
                    {...register('title', {
                      required: 'Title is required',
                    })}
                    error={errors.title?.message}
                  />

                  {/* Description */}
                  <div className="mb-3">
                    <label className="form-label">
                      Description
                    </label>
                    <textarea
                      className="form-control"
                      rows="4"
                      {...register('description', {
                        required: 'Description is required',
                      })}
                    ></textarea>
                    {errors.description && (
                      <div className="text-danger mt-1">
                        {errors.description.message}
                      </div>
                    )}
                  </div>

                  {/* Location */}
                  <Input
                    label="Location"
                    {...register('location', {
                      required: 'Location is required',
                    })}
                    error={errors.location?.message}
                  />

                  {/* Image Upload */}
                  <div className="mb-3">
                    <label className="form-label">
                      Upload Images
                    </label>
                    <input
                      type="file"
                      className="form-control"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                    />

                    {images.length > 0 && (
                      <div className="mt-3 d-flex flex-wrap gap-2">
                        {images.map((image, index) => (
                          <div
                            key={index}
                            className="position-relative"
                          >
                            <img
                              src={URL.createObjectURL(image)}
                              alt={`Upload ${index + 1}`}
                              className="img-thumbnail"
                              style={{
                                width: '100px',
                                height: '100px',
                                objectFit: 'cover',
                              }}
                            />
                            <button
                              type="button"
                              className="btn btn-sm btn-danger position-absolute top-0 end-0"
                              onClick={() =>
                                removeImage(index)
                              }
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="d-flex flex-column flex-sm-row gap-2">
                    <Button
                      type="submit"
                      disabled={loading}
                    >
                      {loading
                        ? 'Reporting...'
                        : 'Report Issue'}
                    </Button>

                    <Button
                      variant="secondary"
                      onClick={() =>
                        navigate('/citizen/issues')
                      }
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default NewIssue;
