import { db } from "@/db";
import { companies } from "@/db/schema";

export async function GET() {
  try {
    const companies = await db.query.companies.findMany({
      limit: 10,
    });
    console.log("compannies ", companies);
    return Response.json({ success: true, data: companies });
  } catch (error) {
    console.log("error ", error);
    return Response.json({ success: false });
  }
}

export async function POST(request: Request) {
  try {
    const newCompany = await request.json();
    await db.insert(companies).values(newCompany);
    return Response.json({
      success: true,
      message: "Company Created Successfully",
    });
  } catch (error) {
    return Response.json({ success: false });
  }
}
