import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Progress } from '@/components/ui/progress';

function CandidateFeedback({ candidate }) {
    // Helper function to get rating from feedback
    const getRating = (feedbackData) => {
        try {
            if (!feedbackData) return 'N/A';

            const feedback = typeof feedbackData === 'string'
                ? JSON.parse(feedbackData)
                : feedbackData;

            const ratingObj = feedback?.feedback?.rating;

            if (!ratingObj) return 'N/A';

            const technicalSkills = ratingObj.technicalSkills || 0;
            const communication = ratingObj.communication || 0;
            const problemSolving = ratingObj.problemSolving || 0;
            const experience = ratingObj.experience || 0;

            const average = (technicalSkills + communication + problemSolving + experience) / 4;

            return average.toFixed(1);
        } catch (error) {
            console.error('Error parsing feedback:', error);
            return 'N/A';
        }
    };

    const rating = getRating(candidate?.feedback);

    // Parse feedback and extract skill ratings
    const getSkillRatings = () => {
        try {
            if (!candidate?.feedback) return { technicalSkills: 0, communication: 0, problemSolving: 0, experience: 0 };
            
            const feedback = typeof candidate.feedback === 'string'
                ? JSON.parse(candidate.feedback)
                : candidate.feedback;
            
            const ratingObj = feedback?.feedback?.rating || {};
            
            return {
                technicalSkills: ratingObj.technicalSkills || 0,
                communication: ratingObj.communication || 0,
                problemSolving: ratingObj.problemSolving || 0,
                experience: ratingObj.experience || 0
            };
        } catch (error) {
            console.error('Error parsing skill ratings:', error);
            return { technicalSkills: 0, communication: 0, problemSolving: 0, experience: 0 };
        }
    };

    const skills = getSkillRatings();

    // Parse feedback and extract summary, recommendation, recommendationMsg
    const getFeedbackDetails = () => {
        try {
            if (!candidate?.feedback) return { summary: '', recommendation: '', recommendationMsg: '' };
            
            const feedback = typeof candidate.feedback === 'string'
                ? JSON.parse(candidate.feedback)
                : candidate.feedback;
            
            const feedbackData = feedback?.feedback || {};
            
            return {
                summary: feedbackData.summary || 'No summary available',
                recommendation: feedbackData.recommendation || 'N/A',
                recommendationMsg: feedbackData.recommendationMsg || 'No recommendation message available'
            };
        } catch (error) {
            console.error('Error parsing feedback details:', error);
            return { summary: '', recommendation: '', recommendationMsg: '' };
        }
    };

    const feedbackDetails = getFeedbackDetails();

    return (
        <Dialog>
            <DialogTrigger asChild><Button variant={'outline'} className='gap-2'>
                View Feedback
                <ArrowRight className='h-4 w-4' />
            </Button></DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Feedback</DialogTitle>
                    <DialogDescription asChild>
                        <div className='mt-5' >
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center gap-3'>
                                    <h2 className='bg-gray-500 p-3 px-4.5 text-white rounded-full font-bold text-center'>{candidate?.userName[0]}</h2>
                                    <div>
                                        <h2 className='font-bold text-black'>{candidate?.userName}</h2>
                                        <h2 className='text-sm text-gray-600'>{candidate?.userEmail}</h2>
                                    </div>
                                </div>
                                <div className='flex items-center gap-4'>
                                    <h2 className='text-sm font-semibold'>Rating: <span className='text-lg text-green-600'>{rating}/10</span></h2>
                                </div>
                            </div>
                            <div className='mt-5'>
                                <h2 className='font-bold text-black'>Skills Assessment</h2>
                                <div className='mt-3 grid grid-cols-2 gap-10'>
                                    <div>
                                        <h2 className='flex justify-between text-sm'>Technical Skills <span>{skills.technicalSkills}/10</span></h2>
                                        <Progress value={skills.technicalSkills * 10} className='mt-2' />
                                    </div>
                                    <div>
                                        <h2 className='flex justify-between text-sm'>Communication <span>{skills.communication}/10</span></h2>
                                        <Progress value={skills.communication * 10} className='mt-2' />
                                    </div>
                                    <div>
                                        <h2 className='flex justify-between text-sm'>Problem Solving <span>{skills.problemSolving}/10</span></h2>
                                        <Progress value={skills.problemSolving * 10} className='mt-2' />
                                    </div>
                                    <div>
                                        <h2 className='flex justify-between text-sm'>Experience <span>{skills.experience}/10</span></h2>
                                        <Progress value={skills.experience * 10} className='mt-2' />
                                    </div>
                                </div>
                            </div>
                            <div className='mt-5'>
                                <h2 className='font-bold text-black'>Summary</h2>
                                <p className='text-sm text-gray-600 bg-gray-100 p-3 rounded-lg mt-1'>{feedbackDetails.summary}</p>
                            </div>
                            <div className='mt-5'>
                                <h2 className='font-bold text-black'>Recommendation</h2>
                                <p className={`text-sm p-3 rounded-lg mt-1 font-semibold ${
                                    feedbackDetails.recommendation === 'Recommended' 
                                        ? 'bg-green-100 text-green-700 border border-green-300' 
                                        : 'bg-red-100 text-red-700 border border-red-300'
                                }`}>
                                    {feedbackDetails.recommendation}
                                </p>
                            </div>
                            <div className='mt-5'>
                                <h2 className='font-bold text-black'>Recommendation Message</h2>
                                <p className='text-sm bg-gray-100 p-3 rounded-lg text-gray-600 mt-1'>{feedbackDetails.recommendationMsg}</p>

                            </div>
                        </div>
                    </DialogDescription>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
}

export default CandidateFeedback;