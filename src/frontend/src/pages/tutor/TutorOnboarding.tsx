import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGetMyTutorProfile, useCreateTutorProfile, useUpdateTutorProfile } from '../../hooks/useQueries';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Checkbox } from '../../components/ui/checkbox';
import { toast } from 'sonner';
import { Toaster } from '../../components/ui/sonner';

const grades = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
const subjects = ['Mathematics', 'Science', 'English', 'Hindi', 'Social Studies', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accounts'];
const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'];

export default function TutorOnboarding() {
  const navigate = useNavigate();
  const { data: existingProfile, isLoading: profileLoading } = useGetMyTutorProfile();
  const createProfile = useCreateTutorProfile();
  const updateProfile = useUpdateTutorProfile();

  const isEditing = !!existingProfile;

  const [formData, setFormData] = useState({
    name: '',
    subjects: [] as string[],
    grades: [] as string[],
    experience: '',
    mode: [] as string[],
    availability: '',
    city: '',
  });

  useEffect(() => {
    if (existingProfile) {
      setFormData({
        name: existingProfile.name,
        subjects: existingProfile.subjects,
        grades: existingProfile.grades,
        experience: existingProfile.experience,
        mode: existingProfile.mode,
        availability: existingProfile.availability,
        city: existingProfile.city,
      });
    }
  }, [existingProfile]);

  const handleSubjectToggle = (subject: string) => {
    setFormData((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter((s) => s !== subject)
        : [...prev.subjects, subject],
    }));
  };

  const handleGradeToggle = (grade: string) => {
    setFormData((prev) => ({
      ...prev,
      grades: prev.grades.includes(grade)
        ? prev.grades.filter((g) => g !== grade)
        : [...prev.grades, grade],
    }));
  };

  const handleModeToggle = (mode: string) => {
    setFormData((prev) => ({
      ...prev,
      mode: prev.mode.includes(mode)
        ? prev.mode.filter((m) => m !== mode)
        : [...prev.mode, mode],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.subjects.length === 0) {
      toast.error('Please select at least one subject');
      return;
    }

    if (formData.grades.length === 0) {
      toast.error('Please select at least one grade');
      return;
    }

    if (formData.mode.length === 0) {
      toast.error('Please select at least one mode (Home/Online)');
      return;
    }

    try {
      if (isEditing) {
        await updateProfile.mutateAsync({
          subjects: formData.subjects,
          grades: formData.grades,
          experience: formData.experience,
          mode: formData.mode,
          availability: formData.availability,
          city: formData.city,
        });
        toast.success('Profile updated successfully!');
      } else {
        await createProfile.mutateAsync(formData);
        toast.success('Profile created successfully! Awaiting verification.');
      }
      navigate({ to: '/tutor/dashboard' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to save profile');
    }
  };

  if (profileLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Toaster />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                {isEditing ? 'Edit Tutor Profile' : 'Create Tutor Profile'}
              </CardTitle>
              <CardDescription>
                {isEditing
                  ? 'Update your profile information'
                  : 'Complete your profile to start receiving leads'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {!isEditing && (
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Subjects * (Select one or more)</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {subjects.map((subject) => (
                      <div key={subject} className="flex items-center space-x-2">
                        <Checkbox
                          id={`subject-${subject}`}
                          checked={formData.subjects.includes(subject)}
                          onCheckedChange={() => handleSubjectToggle(subject)}
                        />
                        <label htmlFor={`subject-${subject}`} className="text-sm cursor-pointer">
                          {subject}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Grades / Classes * (Select one or more)</Label>
                  <div className="grid grid-cols-4 gap-3">
                    {grades.map((grade) => (
                      <div key={grade} className="flex items-center space-x-2">
                        <Checkbox
                          id={`grade-${grade}`}
                          checked={formData.grades.includes(grade)}
                          onCheckedChange={() => handleGradeToggle(grade)}
                        />
                        <label htmlFor={`grade-${grade}`} className="text-sm cursor-pointer">
                          {grade}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Experience *</Label>
                  <Textarea
                    id="experience"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    placeholder="Describe your teaching experience (e.g., 5 years teaching Mathematics to high school students)"
                    rows={4}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Mode * (Select one or more)</Label>
                  <div className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="mode-home"
                        checked={formData.mode.includes('Home')}
                        onCheckedChange={() => handleModeToggle('Home')}
                      />
                      <label htmlFor="mode-home" className="text-sm cursor-pointer">
                        Home Tuition
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="mode-online"
                        checked={formData.mode.includes('Online')}
                        onCheckedChange={() => handleModeToggle('Online')}
                      />
                      <label htmlFor="mode-online" className="text-sm cursor-pointer">
                        Online Tuition
                      </label>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="availability">Availability *</Label>
                  <Input
                    id="availability"
                    value={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                    placeholder="e.g., Weekdays 5-9 PM, Weekends 10 AM - 6 PM"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Select value={formData.city} onValueChange={(value) => setFormData({ ...formData, city: value })}>
                    <SelectTrigger id="city">
                      <SelectValue placeholder="Select your city" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={createProfile.isPending || updateProfile.isPending}
                  >
                    {createProfile.isPending || updateProfile.isPending
                      ? 'Saving...'
                      : isEditing
                      ? 'Update Profile'
                      : 'Create Profile'}
                  </Button>
                  {isEditing && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => navigate({ to: '/tutor/dashboard' })}
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
