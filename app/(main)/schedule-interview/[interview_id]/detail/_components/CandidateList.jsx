import React from 'react';
import moment from 'moment';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import CandidateFeedback from './CandidateFeedback';

function CandidateList({ candidateList }) {
    const candidates = candidateList || [];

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

    return (
        <div>
            <h2 className=' font-bold my-5'>Candidates ({candidates.length})</h2>
            <div className='grid grid-cols-1 gap-3'>
                {candidates.map((item, index) => {
                    const rating = getRating(item?.feedback);
                    return <div key={index} className='flex p-5 items-center justify-between bg-gray-100 rounded-lg border border-gray-200'>
                        <div className='flex items-center gap-3'>
                            <h2 className='bg-gray-500 p-3 px-4.5 text-white rounded-full font-bold text-center'>{item?.userName[0]}</h2>
                            <div>
                                <h2 className='font-bold'>{item?.userName}</h2>
                                <h2 className='text-sm text-gray-600'>{moment(item?.created_at).format('MMM DD, YYYY')}</h2>
                            </div>
                        </div>
                        <div className='flex items-center gap-4'>
                            <h2 className='text-sm font-semibold'>Rating: <span className='text-lg text-green-600'>{rating}/10</span></h2>
                            <CandidateFeedback candidate = {item}></CandidateFeedback>
                        </div>
                    </div>
                })}
            </div>
        </div>
    );
}

export default CandidateList;