'use client';
import React from 'react';
import { useParams } from 'next/navigation';
import { supabase } from '@/service/supabaseClient';
import { useUser } from '@/app/Provider';
import { useEffect, useState } from 'react';
import InterViewDetailContent from './_components/InterViewDetailContent';
import CandidateList from './_components/CandidateList';
function InterviewDetail() {
    const {interview_id} = useParams(); 
    const {user} = useUser();
    const [interviewDetail, setInterviewDetail] = useState();
    
    const GetInterviewDetail = async () => {
        const result = await supabase.from('Interview')
		.select('jobPosition, duration, created_at, jobDescription, type , questionList , interview_id, interview-feedback(userEmail , feedback , created_at , userName)')
		.eq('userEmail', user?.email)
        .eq('interview_id', interview_id)

        setInterviewDetail(result.data[0]);
        
        console.log("interviewDetail",result.data[0]);
		
    };
    useEffect(() => {
        user  && interview_id && GetInterviewDetail();
    }, [user, interview_id]);
    return (
        <div className='mt-5'>
            <h2 className='text-2xl font-bold'>Interview Detail</h2>
            <InterViewDetailContent interviewDetail={interviewDetail}></InterViewDetailContent>
            <CandidateList candidateList={interviewDetail?.['interview-feedback']}></CandidateList>
        </div>
    );
}

export default InterviewDetail;

