using Exercise2.Entities;
namespace Exercise2
{
    public static class Program
    {
        static void Main()
        {
            // part a of Exercise 1 -------------------------------------------------------------------------
            List<Student> randomValue = [
            new ("David", new Score { Math = 6.94f, Physic = 0.51f, Chemistry = 2.44f }),
            new ("Grace", new Score { Math = 4.09f, Physic = 9.88f, Chemistry = 7.71f }),
            new ("Liam", new Score { Math = 1.05f, Physic = 5.23f, Chemistry = 0.15f }),
            new ("Ivy", new Score { Math = 9f, Physic = 7f, Chemistry = 8}),
            new ("Tom", new Score { Math = 2.87f, Physic = 7.35f, Chemistry = 4.55f }),
            new ("Sara", new Score { Math = 6f, Physic = 7f, Chemistry = 8 }),
            new ("Henry", new Score { Math = 8f, Physic = 7f, Chemistry = 6f }),
            new ("Jack", new Score { Math = 5, Physic = 10f, Chemistry = 6f }),
            new ("Eve", new Score { Math = 7.66f, Physic = 2.58f, Chemistry = 3.79f }),
            new ("Mia", new Score { Math = 3.51f, Physic = 8.72f, Chemistry = 5.91f }),
            new ("Quinn", new Score { Math = 6.08f, Physic = 0.93f, Chemistry = 1.99f }),
            new ("Noah", new Score { Math = 9.17f, Physic = 6.40f, Chemistry = 8.34f }),
            new ("Kelly", new Score { Math = 1.30f, Physic = 2.05f, Chemistry = 4.68f }),
            new ("Charlie", new Score { Math = 4.75f, Physic = 7.81f, Chemistry = 0.22f }),
            new ("Paul", new Score { Math = 8.59f, Physic = 3.16f, Chemistry = 7.03f })
            ];
            Console.WriteLine("------------------------------------------");
            foreach(var student in randomValue)
            {
                Console.WriteLine($"{student.Name} - Average Score: {student.AverageScore():F2}");
            }

            // part b of Exercise 1 -------------------------------------------------------------------------

            Console.WriteLine("----- Students Sorted by Descending Average Score -----");
            DescAvarageSorting(randomValue);
            foreach(var student in randomValue)
            {
                Console.WriteLine($"{student.Name} - Average Score: {student.AverageScore():F2}");
            }

            // part c of Exercise 1 -------------------------------------------------------------------------

            Console.WriteLine("----- Searching for Students by Average Score -----");
            List<Student> targetObjects = FindAllByAverageScore(randomValue, 2f);

            if(targetObjects.Count > 0)
                foreach (var student in targetObjects)
                {
                    Console.WriteLine($"Found Student: {student.Name} with Average Score: {student.AverageScore():F2}");
                }
            else 
                Console.WriteLine("No student found with the specified average score.");
            Console.WriteLine("----- End of Program -----");
            Console.WriteLine("Press any key to escape");
            Console.ReadKey();
            return ;
        }

        // part b of Exercise 1 ---------------------------------------------------------
        public static void DescAvarageSorting(List<Student> students)
        {
            for (int i = 0; i < students.Count - 1; i++)
            {
                for (int j = i + 1; j < students.Count; j++)
                {
                    float avgI = students[i].AverageScore();
                    float avgJ = students[j].AverageScore();

                    bool needSwap = false;

                    if (avgI < avgJ)
                    {
                        needSwap = true;
                    }
                    else if (avgI == avgJ)
                    {
                        if (string.Compare(students[i].Name, students[j].Name, StringComparison.Ordinal) > 0)
                        {
                            needSwap = true;
                        }
                    }
                    if (needSwap)
                    {
                        Swap(students, i, j);
                    }
                }
            }
        }

        private static void Swap(List<Student> list, int i, int j)
        {
            (list[j], list[i]) = (list[i], list[j]);
        }

        // part c of Exercise 1 ---------------------------------------------------------
        public static List<Student> FindAllByAverageScore(List<Student> students, float target)
        {
            int left = 0;
            int right = students.Count - 1;
            int foundIndex = -1;

            while (left <= right)
            {
                int mid = (left + right) / 2;
                float midAvg = students[mid].AverageScore();

                if (midAvg == target)
                {
                    foundIndex = mid;
                    break;
                }

                if (midAvg > target)  
                    left = mid + 1;
                else
                    right = mid - 1;
            }

            if (foundIndex == -1) return [];

            List<Student> result = [];

            // scan left for duplicates
            int i = foundIndex;
            while (i >= 0 && students[i].AverageScore() == target)
            {
                result.Add(students[i]);
                i--;
            }

            // scan right for duplicates
            i = foundIndex + 1;
            while (i < students.Count && students[i].AverageScore() == target)
            {
                result.Add(students[i]);
                i++;
            }

            return result;
        }


    }
}
