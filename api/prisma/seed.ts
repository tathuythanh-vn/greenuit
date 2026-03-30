import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcryptjs';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

function daysAgo(n: number) {
  return new Date(Date.now() - n * 86_400_000);
}
function daysFromNow(n: number) {
  return new Date(Date.now() + n * 86_400_000);
}

async function main() {
  // ─── CLEAN ──────────────────────────────────────────────
  await prisma.image.deleteMany();
  await prisma.pointTransaction.deleteMany();
  await prisma.campaignWasteLog.deleteMany();
  await prisma.campaignCheckin.deleteMany();
  await prisma.campaignRegistration.deleteMany();
  await prisma.collectionPointTrashCategoryJunction.deleteMany();
  await prisma.campaignTrashCategoryJunction.deleteMany();
  await prisma.article.deleteMany();
  await prisma.collectionPoint.deleteMany();
  await prisma.campaign.deleteMany();
  await prisma.trashCategory.deleteMany();
  await prisma.location.deleteMany();
  await prisma.user.deleteMany();
  await prisma.role.deleteMany();
  console.log('Cleaned existing data');

  // ─── ROLES (3) ──────────────────────────────────────────
  const [adminRole, organizerRole, userRole] = await Promise.all([
    prisma.role.create({
      data: {
        name: 'ADMIN',
        description: 'Quản trị viên hệ thống, có toàn quyền quản lý',
      },
    }),
    prisma.role.create({
      data: {
        name: 'ORGANIZER',
        description: 'Người tổ chức và điều phối các chiến dịch môi trường',
      },
    }),
    prisma.role.create({
      data: {
        name: 'USER',
        description: 'Sinh viên / người dùng thông thường, tham gia chiến dịch',
      },
    }),
  ]);
  console.log('Created 3 roles');

  // ─── USERS (10) ─────────────────────────────────────────
  const adminHash = await bcrypt.hash('admin', 10);
  const defaultHash = await bcrypt.hash('password123', 10);

  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'admin@example.com',
        passwordHash: adminHash,
        name: 'Admin GreenUIT',
        roleUuid: adminRole.uuid,
      },
    }),
    prisma.user.create({
      data: {
        email: 'organizer1@uit.edu.vn',
        passwordHash: defaultHash,
        name: 'Nguyễn Văn Hùng',
        roleUuid: organizerRole.uuid,
      },
    }),
    prisma.user.create({
      data: {
        email: 'organizer2@uit.edu.vn',
        passwordHash: defaultHash,
        name: 'Trần Thị Mai',
        roleUuid: organizerRole.uuid,
      },
    }),
    prisma.user.create({
      data: {
        email: 'organizer3@uit.edu.vn',
        passwordHash: defaultHash,
        name: 'Lê Minh Tuấn',
        roleUuid: organizerRole.uuid,
      },
    }),
    prisma.user.create({
      data: {
        email: 'user1@uit.edu.vn',
        passwordHash: defaultHash,
        name: 'Phạm Hoàng An',
        roleUuid: userRole.uuid,
        totalPoints: 150,
      },
    }),
    prisma.user.create({
      data: {
        email: 'user2@uit.edu.vn',
        passwordHash: defaultHash,
        name: 'Võ Thị Bình',
        roleUuid: userRole.uuid,
        totalPoints: 230,
      },
    }),
    prisma.user.create({
      data: {
        email: 'user3@uit.edu.vn',
        passwordHash: defaultHash,
        name: 'Đặng Quốc Cường',
        roleUuid: userRole.uuid,
        totalPoints: 80,
      },
    }),
    prisma.user.create({
      data: {
        email: 'user4@uit.edu.vn',
        passwordHash: defaultHash,
        name: 'Huỳnh Ngọc Diệu',
        roleUuid: userRole.uuid,
        totalPoints: 320,
      },
    }),
    prisma.user.create({
      data: {
        email: 'user5@uit.edu.vn',
        passwordHash: defaultHash,
        name: 'Ngô Thanh Em',
        roleUuid: userRole.uuid,
        totalPoints: 45,
      },
    }),
    prisma.user.create({
      data: {
        email: 'user6@uit.edu.vn',
        passwordHash: defaultHash,
        name: 'Bùi Văn Phúc',
        roleUuid: userRole.uuid,
        totalPoints: 190,
      },
    }),
  ]);
  console.log('Created 10 users');

  // ─── LOCATIONS (10) ─────────────────────────────────────
  const locations = await Promise.all([
    prisma.location.create({
      data: {
        name: 'Sảnh Tòa A — UIT',
        description: 'Sảnh chính tòa nhà A, nơi tổ chức sự kiện lớn',
        address: 'Tòa A, KP6, Linh Trung, Thủ Đức, TP.HCM',
        latitude: 10.8700,
        longitude: 106.8030,
        status: 'APPROVED',
        createdBy: users[0].uuid,
      },
    }),
    prisma.location.create({
      data: {
        name: 'Sân Vận Động UIT',
        description: 'Sân vận động ngoài trời, phù hợp chiến dịch quy mô lớn',
        address: 'SVĐ UIT, Linh Trung, Thủ Đức, TP.HCM',
        latitude: 10.8710,
        longitude: 106.8025,
        status: 'APPROVED',
        createdBy: users[0].uuid,
      },
    }),
    prisma.location.create({
      data: {
        name: 'Khu Ký Túc Xá UIT',
        description: 'Ký túc xá sinh viên, khu dân cư tập trung',
        address: 'KTX UIT, Linh Trung, Thủ Đức, TP.HCM',
        latitude: 10.8690,
        longitude: 106.8040,
        status: 'APPROVED',
        createdBy: users[0].uuid,
      },
    }),
    prisma.location.create({
      data: {
        name: 'Thư Viện UIT',
        description: 'Thư viện trung tâm, nơi đặt thùng thu gom sách cũ',
        address: 'Thư viện UIT, Linh Trung, Thủ Đức, TP.HCM',
        latitude: 10.8705,
        longitude: 106.8035,
        status: 'APPROVED',
        createdBy: users[0].uuid,
      },
    }),
    prisma.location.create({
      data: {
        name: 'Căng-tin UIT',
        description: 'Căng-tin chính, điểm nóng rác thải nhựa',
        address: 'Căng-tin UIT, Linh Trung, Thủ Đức, TP.HCM',
        latitude: 10.8695,
        longitude: 106.8028,
        status: 'APPROVED',
        createdBy: users[0].uuid,
      },
    }),
    prisma.location.create({
      data: {
        name: 'Cổng Chính UIT',
        description: 'Điểm thu gom rác tái chế tại cổng chính',
        address: 'Cổng chính UIT, Linh Trung, Thủ Đức, TP.HCM',
        latitude: 10.8698,
        longitude: 106.8020,
        status: 'APPROVED',
        createdBy: users[0].uuid,
      },
    }),
    prisma.location.create({
      data: {
        name: 'Hành Lang Tòa B',
        description: 'Điểm thu gom tại hành lang tầng 1 tòa B',
        address: 'Tòa B, KP6, Linh Trung, Thủ Đức, TP.HCM',
        latitude: 10.8702,
        longitude: 106.8032,
        status: 'APPROVED',
        createdBy: users[0].uuid,
      },
    }),
    prisma.location.create({
      data: {
        name: 'Sân Trước Tòa C',
        description: 'Khu vực sân trước tòa C, gần bãi giữ xe',
        address: 'Tòa C, KP6, Linh Trung, Thủ Đức, TP.HCM',
        latitude: 10.8707,
        longitude: 106.8038,
        status: 'APPROVED',
        createdBy: users[0].uuid,
      },
    }),
    prisma.location.create({
      data: {
        name: 'Khu Tự Học Tòa E',
        description: 'Khu tự học 24/7, đặt thùng phân loại rác',
        address: 'Tòa E, KP6, Linh Trung, Thủ Đức, TP.HCM',
        latitude: 10.8712,
        longitude: 106.8042,
        status: 'APPROVED',
        createdBy: users[0].uuid,
      },
    }),
    prisma.location.create({
      data: {
        name: 'Bãi Xe UIT',
        description: 'Bãi giữ xe chính, điểm thu gom pin và rác điện tử',
        address: 'Bãi xe UIT, Linh Trung, Thủ Đức, TP.HCM',
        latitude: 10.8688,
        longitude: 106.8015,
        status: 'APPROVED',
        createdBy: users[0].uuid,
      },
    }),
  ]);
  console.log('Created 10 locations');

  // ─── TRASH CATEGORIES (10) ──────────────────────────────
  const trashCats = await Promise.all([
    prisma.trashCategory.create({
      data: { name: 'Giấy & Bìa Carton', description: 'Giấy A4, báo cũ, hộp carton, bìa cứng' },
    }),
    prisma.trashCategory.create({
      data: { name: 'Nhựa PET', description: 'Chai nước, chai nhựa trong có ký hiệu số 1' },
    }),
    prisma.trashCategory.create({
      data: { name: 'Nhựa HDPE', description: 'Can nhựa, chai sữa, nắp chai — ký hiệu số 2' },
    }),
    prisma.trashCategory.create({
      data: { name: 'Kim Loại', description: 'Lon nhôm, vỏ hộp sắt, dây đồng' },
    }),
    prisma.trashCategory.create({
      data: { name: 'Thủy Tinh', description: 'Chai lọ thủy tinh các loại' },
    }),
    prisma.trashCategory.create({
      data: { name: 'Pin & Ắc Quy', description: 'Pin AA/AAA, pin điện thoại, ắc quy cũ' },
    }),
    prisma.trashCategory.create({
      data: { name: 'Rác Hữu Cơ', description: 'Thức ăn thừa, vỏ trái cây, lá cây' },
    }),
    prisma.trashCategory.create({
      data: { name: 'Rác Điện Tử', description: 'Linh kiện, dây cáp, bàn phím, chuột hỏng' },
    }),
    prisma.trashCategory.create({
      data: { name: 'Vải & Quần Áo Cũ', description: 'Quần áo không dùng, vải vụn, giày dép cũ' },
    }),
    prisma.trashCategory.create({
      data: { name: 'Túi Nilon & Màng Bọc', description: 'Túi nilon, màng bọc thực phẩm, bao bì mềm' },
    }),
  ]);
  console.log('Created 10 trash categories');

  // ─── CAMPAIGNS (10) ─────────────────────────────────────
  const campaigns = await Promise.all([
    prisma.campaign.create({
      data: {
        name: 'Ngày Xanh UIT 2025',
        description: 'Chiến dịch làm sạch khuôn viên nhân ngày Môi trường Thế giới',
        startTime: daysAgo(30),
        endTime: daysAgo(29),
        locationUuid: locations[0].uuid,
        rewardPoints: 20,
        status: 'APPROVED',
        qrCodeToken: 'ngay-xanh-2025',
        createdBy: users[1].uuid,
      },
    }),
    prisma.campaign.create({
      data: {
        name: 'Dọn Rác Khuôn Viên',
        description: 'Tổng vệ sinh khuôn viên trường vào sáng thứ Bảy',
        startTime: daysAgo(25),
        endTime: daysAgo(24),
        locationUuid: locations[1].uuid,
        rewardPoints: 15,
        status: 'APPROVED',
        qrCodeToken: 'don-rac-khuon-vien',
        createdBy: users[1].uuid,
      },
    }),
    prisma.campaign.create({
      data: {
        name: 'Tái Chế Giấy Và Nhựa',
        description: 'Thu gom giấy vụn và chai nhựa từ các phòng học, phòng lab',
        startTime: daysAgo(20),
        endTime: daysAgo(19),
        locationUuid: locations[2].uuid,
        rewardPoints: 25,
        status: 'APPROVED',
        qrCodeToken: 'tai-che-giay-nhua',
        createdBy: users[2].uuid,
      },
    }),
    prisma.campaign.create({
      data: {
        name: 'Thu Gom Pin Cũ',
        description: 'Thu gom pin và ắc quy hết hạn để xử lý an toàn',
        startTime: daysAgo(15),
        endTime: daysAgo(14),
        locationUuid: locations[3].uuid,
        rewardPoints: 30,
        status: 'APPROVED',
        qrCodeToken: 'thu-gom-pin-cu',
        createdBy: users[2].uuid,
      },
    }),
    prisma.campaign.create({
      data: {
        name: 'Trồng Cây Xanh UIT',
        description: 'Trồng 50 cây xanh mới trong khuôn viên trường',
        startTime: daysAgo(10),
        endTime: daysAgo(9),
        locationUuid: locations[4].uuid,
        rewardPoints: 35,
        status: 'APPROVED',
        qrCodeToken: 'trong-cay-xanh',
        createdBy: users[3].uuid,
      },
    }),
    prisma.campaign.create({
      data: {
        name: 'Chiến Dịch Zero Waste',
        description: 'Thử thách một ngày không tạo rác thải tại UIT',
        startTime: daysFromNow(5),
        endTime: daysFromNow(6),
        locationUuid: locations[0].uuid,
        rewardPoints: 40,
        status: 'APPROVED',
        qrCodeToken: 'zero-waste',
        createdBy: users[3].uuid,
      },
    }),
    prisma.campaign.create({
      data: {
        name: 'Tuần Lễ Không Túi Nilon',
        description: 'Sử dụng túi vải, hộp cơm thay cho túi nilon trong 1 tuần',
        startTime: daysFromNow(10),
        endTime: daysFromNow(17),
        locationUuid: locations[1].uuid,
        rewardPoints: 50,
        status: 'PENDING',
        createdBy: users[1].uuid,
      },
    }),
    prisma.campaign.create({
      data: {
        name: 'Dọn Dẹp Ký Túc Xá',
        description: 'Tổng vệ sinh KTX, phân loại rác đúng cách',
        startTime: daysFromNow(15),
        endTime: daysFromNow(16),
        locationUuid: locations[2].uuid,
        rewardPoints: 20,
        status: 'PENDING',
        createdBy: users[2].uuid,
      },
    }),
    prisma.campaign.create({
      data: {
        name: 'Đổi Rác Lấy Quà',
        description: 'Mang rác tái chế đến đổi lấy cây xanh và sticker',
        startTime: daysFromNow(20),
        endTime: daysFromNow(21),
        locationUuid: locations[3].uuid,
        rewardPoints: 15,
        status: 'PENDING',
        createdBy: users[3].uuid,
      },
    }),
    prisma.campaign.create({
      data: {
        name: 'Ngày Hội Môi Trường',
        description: 'Sự kiện tổng kết các hoạt động xanh trong năm học',
        startTime: daysFromNow(30),
        endTime: daysFromNow(31),
        locationUuid: locations[4].uuid,
        rewardPoints: 60,
        status: 'PENDING',
        createdBy: users[1].uuid,
      },
    }),
  ]);
  console.log('Created 10 campaigns');

  // ─── COLLECTION POINTS (10) ─────────────────────────────
  const collPoints = await Promise.all([
    prisma.collectionPoint.create({
      data: {
        name: 'Thùng Giấy — Cổng Chính',
        description: 'Thu gom giấy và bìa carton',
        locationUuid: locations[5].uuid,
        startTime: daysAgo(30),
        endTime: daysFromNow(365),
        status: 'APPROVED',
        createdBy: users[1].uuid,
      },
    }),
    prisma.collectionPoint.create({
      data: {
        name: 'Thùng Nhựa — Cổng Chính',
        description: 'Thu gom chai nhựa PET và HDPE',
        locationUuid: locations[5].uuid,
        startTime: daysAgo(30),
        endTime: daysFromNow(365),
        status: 'APPROVED',
        createdBy: users[1].uuid,
      },
    }),
    prisma.collectionPoint.create({
      data: {
        name: 'Thùng Kim Loại — Tòa B',
        description: 'Thu gom lon nhôm và vỏ hộp sắt',
        locationUuid: locations[6].uuid,
        startTime: daysAgo(30),
        endTime: daysFromNow(365),
        status: 'APPROVED',
        createdBy: users[2].uuid,
      },
    }),
    prisma.collectionPoint.create({
      data: {
        name: 'Thùng Hữu Cơ — Tòa B',
        description: 'Rác hữu cơ từ căng-tin và phòng ăn',
        locationUuid: locations[6].uuid,
        startTime: daysAgo(30),
        endTime: daysFromNow(365),
        status: 'APPROVED',
        createdBy: users[2].uuid,
      },
    }),
    prisma.collectionPoint.create({
      data: {
        name: 'Thùng Pin — Sân Tòa C',
        description: 'Thu gom pin, ắc quy cũ — chất thải nguy hại',
        locationUuid: locations[7].uuid,
        startTime: daysAgo(30),
        endTime: daysFromNow(365),
        status: 'APPROVED',
        createdBy: users[3].uuid,
      },
    }),
    prisma.collectionPoint.create({
      data: {
        name: 'Thùng Thủy Tinh — Sân Tòa C',
        description: 'Thu gom chai lọ thủy tinh',
        locationUuid: locations[7].uuid,
        startTime: daysAgo(30),
        endTime: daysFromNow(365),
        status: 'APPROVED',
        createdBy: users[3].uuid,
      },
    }),
    prisma.collectionPoint.create({
      data: {
        name: 'Thùng Điện Tử — Tòa E',
        description: 'Thu gom rác điện tử: dây cáp, linh kiện hỏng',
        locationUuid: locations[8].uuid,
        startTime: daysAgo(30),
        endTime: daysFromNow(365),
        status: 'APPROVED',
        createdBy: users[1].uuid,
      },
    }),
    prisma.collectionPoint.create({
      data: {
        name: 'Thùng Vải — Tòa E',
        description: 'Thu gom quần áo cũ và vải vụn để tái chế',
        locationUuid: locations[8].uuid,
        startTime: daysAgo(30),
        endTime: daysFromNow(365),
        status: 'APPROVED',
        createdBy: users[1].uuid,
      },
    }),
    prisma.collectionPoint.create({
      data: {
        name: 'Thùng Nilon — Bãi Xe',
        description: 'Thu gom túi nilon và màng bọc thực phẩm',
        locationUuid: locations[9].uuid,
        startTime: daysAgo(30),
        endTime: daysFromNow(365),
        status: 'APPROVED',
        createdBy: users[2].uuid,
      },
    }),
    prisma.collectionPoint.create({
      data: {
        name: 'Thùng Tổng Hợp — Bãi Xe',
        description: 'Thu gom các loại rác tái chế hỗn hợp',
        locationUuid: locations[9].uuid,
        startTime: daysAgo(30),
        endTime: daysFromNow(365),
        status: 'APPROVED',
        createdBy: users[2].uuid,
      },
    }),
  ]);
  console.log('Created 10 collection points');

  // ─── CAMPAIGN ↔ TRASH CATEGORY (10) ─────────────────────
  const campTrashPairs: [number, number][] = [
    [0, 0], [0, 1], [1, 6], [1, 9],
    [2, 0], [2, 1], [3, 5], [3, 7],
    [4, 6], [4, 0],
  ];
  await Promise.all(
    campTrashPairs.map(([c, t]) =>
      prisma.campaignTrashCategoryJunction.create({
        data: {
          campaignUuid: campaigns[c].uuid,
          trashCategoryUuid: trashCats[t].uuid,
        },
      }),
    ),
  );
  console.log('Created 10 campaign-trash junctions');

  // ─── COLLECTION POINT ↔ TRASH CATEGORY (10) ─────────────
  const cpTrashPairs: [number, number][] = [
    [0, 0], [1, 1], [1, 2], [2, 3],
    [3, 6], [4, 5], [5, 4], [6, 7],
    [7, 8], [8, 9],
  ];
  await Promise.all(
    cpTrashPairs.map(([cp, t]) =>
      prisma.collectionPointTrashCategoryJunction.create({
        data: {
          collectionPointUuid: collPoints[cp].uuid,
          trashCategoryUuid: trashCats[t].uuid,
        },
      }),
    ),
  );
  console.log('Created 10 collection-point-trash junctions');

  // ─── CAMPAIGN REGISTRATIONS (10) ────────────────────────
  // pairs: [campaignIdx, userIdx]  — users 4-9 are regular users
  const regPairs: [number, number][] = [
    [0, 4], [0, 5], [1, 4], [1, 6],
    [2, 5], [2, 7], [3, 6], [3, 8],
    [4, 7], [4, 9],
  ];
  await Promise.all(
    regPairs.map(([c, u]) =>
      prisma.campaignRegistration.create({
        data: {
          campaignUuid: campaigns[c].uuid,
          userUuid: users[u].uuid,
        },
      }),
    ),
  );
  console.log('Created 10 campaign registrations');

  // ─── CAMPAIGN CHECKINS (10) ─────────────────────────────
  const methods: ('QR' | 'MANUAL')[] = [
    'QR', 'MANUAL', 'QR', 'QR', 'MANUAL',
    'QR', 'MANUAL', 'QR', 'QR', 'MANUAL',
  ];
  const checkinNotes = [
    'Đến đúng giờ', null, 'Check-in qua app', null,
    'Đăng ký tại chỗ', 'Quét QR tại sảnh', null,
    'Check-in sớm 15 phút', 'QR code tại cổng', 'Xác nhận bởi BTC',
  ];
  await Promise.all(
    regPairs.map(([c, u], i) =>
      prisma.campaignCheckin.create({
        data: {
          campaignUuid: campaigns[c].uuid,
          userUuid: users[u].uuid,
          method: methods[i],
          note: checkinNotes[i],
        },
      }),
    ),
  );
  console.log('Created 10 campaign checkins');

  // ─── CAMPAIGN WASTE LOGS (10) ───────────────────────────
  const wasteLogs: { c: number; t: number; kg: string; note: string }[] = [
    { c: 0, t: 0, kg: '12.50', note: 'Giấy A4 từ phòng lab' },
    { c: 0, t: 1, kg: '8.30', note: 'Chai nhựa PET thu được' },
    { c: 1, t: 6, kg: '25.00', note: 'Rác hữu cơ từ căng-tin' },
    { c: 1, t: 9, kg: '5.20', note: 'Túi nilon thu gom sân trường' },
    { c: 2, t: 0, kg: '18.75', note: 'Bìa carton từ kho' },
    { c: 2, t: 1, kg: '14.60', note: 'Chai nhựa từ KTX' },
    { c: 3, t: 5, kg: '3.40', note: 'Pin AA và AAA thu được' },
    { c: 3, t: 7, kg: '6.80', note: 'Dây cáp và chuột cũ' },
    { c: 4, t: 6, kg: '30.00', note: 'Lá cây và cành khô sau cắt tỉa' },
    { c: 4, t: 0, kg: '9.10', note: 'Bao bì phân bón' },
  ];
  await Promise.all(
    wasteLogs.map((wl) =>
      prisma.campaignWasteLog.create({
        data: {
          campaignUuid: campaigns[wl.c].uuid,
          trashCategoryUuid: trashCats[wl.t].uuid,
          weightKg: wl.kg,
          note: wl.note,
          loggedAt: daysAgo(30 - wl.c * 5),
          createdBy: users[1].uuid,
        },
      }),
    ),
  );
  console.log('Created 10 campaign waste logs');

  // ─── POINT TRANSACTIONS (10) ────────────────────────────
  await Promise.all(
    regPairs.map(([c, u]) =>
      prisma.pointTransaction.create({
        data: {
          userUuid: users[u].uuid,
          points: campaigns[c].rewardPoints,
          type: 'CHECKIN',
          sourceType: 'CAMPAIGN',
          sourceUuid: campaigns[c].uuid,
          description: `Điểm danh chiến dịch "${campaigns[c].name}"`,
        },
      }),
    ),
  );
  console.log('Created 10 point transactions');

  // ─── ARTICLES (10) ──────────────────────────────────────
  await Promise.all([
    prisma.article.create({
      data: {
        title: '5 Cách Giảm Rác Nhựa Mỗi Ngày',
        content:
          'Sử dụng bình nước cá nhân, mang túi vải khi đi chợ, từ chối ống hút nhựa, chọn sản phẩm ít bao bì, và tái sử dụng hộp đựng thực phẩm. Những thay đổi nhỏ này có thể giảm đáng kể lượng rác nhựa bạn tạo ra mỗi ngày.',
        category: 'TIP',
        status: 'APPROVED',
        coverImg: 'https://picsum.photos/seed/tip1/800/400',
        createdBy: users[0].uuid,
      },
    }),
    prisma.article.create({
      data: {
        title: 'Hướng Dẫn Phân Loại Rác Tại Nguồn',
        content:
          'Rác được chia thành 3 nhóm chính: rác hữu cơ (thức ăn thừa, lá cây), rác tái chế (giấy, nhựa, kim loại, thủy tinh), và rác còn lại. Hãy đặt 3 thùng rác riêng biệt tại nhà và tập thói quen phân loại ngay khi vứt rác.',
        category: 'GUIDE',
        status: 'APPROVED',
        coverImg: 'https://picsum.photos/seed/guide1/800/400',
        createdBy: users[0].uuid,
      },
    }),
    prisma.article.create({
      data: {
        title: 'UIT Thu Gom Hơn 200kg Rác Tái Chế Trong Tháng 3',
        content:
          'Trong tháng 3 vừa qua, cộng đồng UIT đã thu gom được hơn 200kg rác tái chế thông qua các chiến dịch Ngày Xanh và Dọn Rác Khuôn Viên. Đây là kết quả ấn tượng nhờ sự tham gia tích cực của hơn 500 sinh viên.',
        category: 'NEWS',
        status: 'APPROVED',
        coverImg: 'https://picsum.photos/seed/news1/800/400',
        createdBy: users[1].uuid,
      },
    }),
    prisma.article.create({
      data: {
        title: 'Tại Sao Không Nên Vứt Pin Vào Thùng Rác Thường?',
        content:
          'Pin chứa các kim loại nặng như thủy ngân, cadmium và chì. Khi vứt vào bãi rác, các chất này ngấm vào đất và nước ngầm, gây ô nhiễm nghiêm trọng. Hãy mang pin cũ đến các điểm thu gom chuyên dụng tại UIT.',
        category: 'TIP',
        status: 'APPROVED',
        coverImg: 'https://picsum.photos/seed/tip2/800/400',
        createdBy: users[2].uuid,
      },
    }),
    prisma.article.create({
      data: {
        title: 'Chiến Dịch Zero Waste Sắp Diễn Ra Tại UIT',
        content:
          'Chiến dịch Zero Waste — Một ngày không rác thải sẽ diễn ra vào tuần tới tại Sảnh Tòa A. Mỗi sinh viên tham gia sẽ được tặng bộ kit gồm bình nước inox, túi vải và hộp cơm tre.',
        category: 'NEWS',
        status: 'APPROVED',
        coverImg: 'https://picsum.photos/seed/news2/800/400',
        createdBy: users[3].uuid,
      },
    }),
    prisma.article.create({
      data: {
        title: 'Cách Làm Phân Compost Từ Rác Hữu Cơ',
        content:
          'Bước 1: Chuẩn bị thùng ủ có lỗ thoát khí. Bước 2: Xếp lớp rác hữu cơ xen kẽ lá khô. Bước 3: Tưới ẩm và đảo trộn mỗi tuần. Sau 2-3 tháng, bạn sẽ có phân compost chất lượng cao cho cây trồng.',
        category: 'GUIDE',
        status: 'APPROVED',
        coverImg: 'https://picsum.photos/seed/guide2/800/400',
        createdBy: users[0].uuid,
      },
    }),
    prisma.article.create({
      data: {
        title: 'Top 10 Sinh Viên Xanh Nhất UIT Tháng Này',
        content:
          'Bảng xếp hạng sinh viên tích cực nhất trong các hoạt động môi trường tháng này. Dẫn đầu là bạn Huỳnh Ngọc Diệu với 320 điểm xanh, tiếp theo là Võ Thị Bình (230 điểm) và Bùi Văn Phúc (190 điểm).',
        category: 'NEWS',
        status: 'APPROVED',
        coverImg: 'https://picsum.photos/seed/news3/800/400',
        createdBy: users[1].uuid,
      },
    }),
    prisma.article.create({
      data: {
        title: 'Hướng Dẫn Tái Chế Quần Áo Cũ Thành Túi Vải',
        content:
          'Bạn có thể biến quần áo cũ thành túi vải shopping chỉ với kéo và kim chỉ. Cắt phần thân áo, khâu đáy lại, và giữ nguyên phần tay áo làm quai xách. Đây là cách tuyệt vời để giảm rác thải thời trang.',
        category: 'GUIDE',
        status: 'APPROVED',
        coverImg: 'https://picsum.photos/seed/guide3/800/400',
        createdBy: users[2].uuid,
      },
    }),
    prisma.article.create({
      data: {
        title: 'Mẹo Tiết Kiệm Điện Trong Phòng Trọ Sinh Viên',
        content:
          'Tắt đèn khi ra khỏi phòng, rút sạc khi không dùng, sử dụng đèn LED, và tận dụng ánh sáng tự nhiên. Những thói quen nhỏ giúp giảm 30% hóa đơn điện và giảm phát thải carbon.',
        category: 'TIP',
        status: 'APPROVED',
        coverImg: 'https://picsum.photos/seed/tip3/800/400',
        createdBy: users[3].uuid,
      },
    }),
    prisma.article.create({
      data: {
        title: 'Kế Hoạch Xanh UIT 2025-2026',
        content:
          'Ban Quản lý UIT công bố kế hoạch xanh cho năm học mới: lắp thêm 50 thùng phân loại rác, trồng 100 cây xanh, và tổ chức ít nhất 2 chiến dịch môi trường mỗi tháng. Mục tiêu giảm 40% rác thải ra bãi rác.',
        category: 'NEWS',
        status: 'PENDING',
        coverImg: 'https://picsum.photos/seed/news4/800/400',
        createdBy: users[0].uuid,
      },
    }),
  ]);
  console.log('Created 10 articles');

  // ─── IMAGES (10) ────────────────────────────────────────
  await Promise.all([
    ...campaigns.slice(0, 5).flatMap((camp, i) => [
      prisma.image.create({
        data: {
          url: `https://picsum.photos/seed/camp${i}a/1200/600`,
          size: BigInt(250_000 + i * 10_000),
          mimeType: 'image/jpeg',
          entityType: 'CAMPAIGN',
          entityUuid: camp.uuid,
          sortOrder: 0,
          createdBy: users[1].uuid,
        },
      }),
    ]),
    ...collPoints.slice(0, 5).map((cp, i) =>
      prisma.image.create({
        data: {
          url: `https://picsum.photos/seed/cp${i}/1200/600`,
          size: BigInt(180_000 + i * 8_000),
          mimeType: 'image/jpeg',
          entityType: 'COLLECTION_POINT',
          entityUuid: cp.uuid,
          sortOrder: 0,
          createdBy: users[1].uuid,
        },
      }),
    ),
  ]);
  console.log('Created 10 images');

  console.log('\nSeed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
