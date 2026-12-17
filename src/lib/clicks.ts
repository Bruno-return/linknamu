// 클릭 수를 MongoDB에 저장하고 읽는 코드입니다. 서버에서만 사용합니다.
import { MongoClient } from "mongodb";

type ClickDoc = { _id: string; count: number };

// 연결은 한 번만 만들고 계속 다시 씁니다
const store = globalThis as typeof globalThis & { mongoClient?: MongoClient };

function clicks() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 없습니다 (.env.local 확인)");
  store.mongoClient ??= new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
  return store.mongoClient.db("linknamu").collection<ClickDoc>("clicks");
}

/** 여러 링크의 클릭 수를 한 번에 가져옵니다 */
export async function getCounts(ids: string[]) {
  const docs = await clicks()
    .find({ _id: { $in: ids } })
    .toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

/** 클릭 수를 1 늘리고, 늘어난 값을 돌려줍니다 */
export async function addClick(id: string) {
  const doc = await clicks().findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc!.count;
}
