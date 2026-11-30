import { courseApi } from "../api/courseApi";
import { teacherApi } from "../api/teacherApi";
import ScrollProgress from "../components/common/ScrollProgress";
import { FEATURED_TEACHER_IDS } from "../constants/siteInfo";
import { useFetch } from "../hooks/useFetch";
import AiAdvisorSection from "./home/AiAdvisorSection";
import ExamCountdown from "./home/ExamCountdown";
import FaqSection from "./home/FaqSection";
import ForYouSection from "./home/ForYouSection";
import HomeCta from "./home/HomeCta";
import HomeHero from "./home/HomeHero";
import LearningJourney from "./home/LearningJourney";
import TeacherShowcase from "./home/TeacherShowcase";

const loadLatestCourse = () => courseApi.getPublicList({ limit: 1 });
const SHOWCASE_SIZE = 8;

// Lấy cả danh sách công khai (tối đa 100) để giáo viên được ghim vẫn hiện dù tên đứng sau trong thứ tự A-Z
const loadTeachers = async () => {
  const res = await teacherApi.getPublicList({ limit: 100 });
  const { items } = res.data;
  const pinned = FEATURED_TEACHER_IDS.map((id) => items.find((teacher) => teacher.id === id)).filter(Boolean);
  const others = items.filter((teacher) => !FEATURED_TEACHER_IDS.includes(teacher.id));
  return { ...res, data: { ...res.data, items: [...pinned, ...others].slice(0, SHOWCASE_SIZE) } };
};

export default function HomePage() {
  const latest = useFetch(loadLatestCourse);
  const teachers = useFetch(loadTeachers);

  return (
    <>
      <ScrollProgress />
      <HomeHero latest={latest} />
      <ExamCountdown />
      <ForYouSection />
      <LearningJourney />
      <AiAdvisorSection />
      <TeacherShowcase teachers={teachers} />
      <FaqSection />
      <HomeCta />
    </>
  );
}
