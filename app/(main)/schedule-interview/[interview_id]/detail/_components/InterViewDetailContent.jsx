import { Calendar, Clock } from 'lucide-react';
import moment from 'moment';
import React from 'react';

function InterViewDetailContent({interviewDetail}) {
    // Parse questionList if it's a JSON string
    const questionList = interviewDetail?.questionList 
        ? (typeof interviewDetail.questionList === 'string' 
            ? JSON.parse(interviewDetail.questionList) 
            : interviewDetail.questionList)
        : [];

    return (
        <div className='mt-5 rounded-lg p-5 bg-gray-100' >
            <h2>{interviewDetail?.jobPosition}</h2>
            <div className='mt-5 flex items-center justify-between'>
                <div >
                    <h2 className='text-gray-500 text-sm mb-2' >Duration</h2>
                    <h2 className='flex items-center gap-2  font-bold text-sm'><Clock className='h-4 w-4'></Clock>{interviewDetail?.duration}</h2>
                </div>
                <div>
                    <h2 className='text-gray-500 text-sm mb-2' >Created At</h2>
                    <h2 className='flex items-center gap-2  font-bold text-sm'><Calendar className='h-4 w-4'></Calendar>{moment(interviewDetail?.created_at).format('MMM DD, YYYY')}</h2>
                </div>
                <div>
                    <h2 className='text-gray-500 text-sm mb-2' >Type</h2>
                    <h2 className='flex items-center gap-2  font-bold text-sm'><Clock className='h-4 w-4'></Clock>{interviewDetail?.type}</h2>
                </div>
            </div>
            <div className='mt-5'>
                <h2 className='font-bold mb-2' >Job Description</h2>
                <h2 className='leading-6 text-sm ' >{interviewDetail?.jobDescription}</h2>
            </div>
            <div className='mt-5'>
                <h2 className='font-bold mb-2' >Question List</h2>
                <div className='grid grid-cols-2 gap-3 mt-2'>
                {questionList.map((item,index)=>{
                   return <h2 key={index} className=' text-xs '>{index+1}. {item?.question}</h2>
                })}
                </div>
               
            </div>
        </div>
    );
}

export default InterViewDetailContent;
