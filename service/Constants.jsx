import {
	BriefcaseBusinessIcon,
	Calendar,
	Code2Icon,
	LayoutDashboard,
	List,
	Puzzle,
	Settings,
	User2Icon,
} from 'lucide-react';

export const SideBarOptions = [
	{
		name: 'Dashboard',
		icon: LayoutDashboard,
		path: '/dashboard',
	},
	{
		name: 'Schedule Interview',
		icon: Calendar,
		path: '/schedule-interview',
	},
	{
		name: 'All Interview',
		icon: List,
		path: '/all-interview',
	},
	{
		name: 'Settings',
		icon: Settings,
		path: '/settings',
	},
];

export const InterviewTypes = [
	{
		title: 'Technical',
		icon: Code2Icon,
	},
	{
		title: 'Behavioral',
		icon: User2Icon,
	},
	{
		title: 'Experiential',
		icon: BriefcaseBusinessIcon,
	},
	{
		title: 'Problem Solving',
		icon: Puzzle,
	},
];

export const QUESTION_PROMPT = `You are an expert technical interviewer.
Based on the following inputs, generate a well-structured list of high-quality interview questions:
Job Title: {{jobPosition}}
Job Description: {{jobDescription}}
Interview Duration: {{interviewDuration}}
Interview Type: {{interviewType}}

📝 Your task:
Analyze the job description to identify key responsibilities, required skills, and expected experience.
Generate a list of interview questions depends on interview duration
Adjust the number and depth of questions to match the interview duration.
Ensure the questions match the tone and structure of a real-life {{interviewType}} interview.
🍀 Format your response in JSON format with array list of questions.
format: interviewQuestions=[
{
 question:"",
 type:'Technical/Behavioral/Experince/Problem Solving/'
},{
 ...
}]


🎯 The goal is to create a structured, relevant, and time-optimized interview plan for a {{jobPosition}} role.
`;
