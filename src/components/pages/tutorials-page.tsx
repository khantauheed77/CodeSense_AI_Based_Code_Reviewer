import { Tutorials } from "../tutorials";

interface TutorialsPageProps {
  onCourseClick: (courseId: number, courseName: string) => void;
}

export function TutorialsPage({ onCourseClick }: TutorialsPageProps) {
  return <Tutorials onCourseClick={onCourseClick} />;
}