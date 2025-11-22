import { getStudents } from '@/lib/data';
import { StudentTable } from '@/components/admin/student-table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default async function AdminPage() {
  const students = await getStudents();

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Workshop Registrations</CardTitle>
          <CardDescription>
            An overview of all students registered for the AI workshop.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <StudentTable data={students} />
        </CardContent>
      </Card>
    </div>
  );
}
