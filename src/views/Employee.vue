<template>
  <div class="container mt-4">
    <!-- หัวข้อหน้า -->
    <h2 class="mb-3">รายชื่อพนักงาน</h2>
    
    <!-- ตารางแสดงข้อมูลพนักงาน -->
     <div class="text-end mb-2">
      <a href="/add_employee" class="btn btn-dark">Add+</a>
       </div>


    <table class="table table-bordered table-striped">
      <thead class="table-dark">
        <tr>
          <th>รหัสพนักงาน</th>     <!-- employee_id -->
          <th>ชื่อ</th>            <!-- first_name -->
          <th>นามสกุล</th>       <!-- last_name -->
          <th>ที่อยู่</th>           <!-- address -->
          <th>เบอร์โทรศัพท์</th>       <!-- phone -->
          <th>รูปภาพ</th>      <!-- image -->
          <th>username</th>   <!-- username -->
        </tr>
      </thead>

      <tbody>
        <!-- วนลูปข้อมูล customers -->
        <tr v-for="(item,index) in employees" :key="item.emp_id">
          <td>{{ item.emp_id }}</td> <!-- รหัสลูกค้า -->
          <td>{{ item.first_name }}</td>   <!-- ชื่อ -->
          <td>{{ item.last_name }}</td>    <!-- นามสกุล -->
          <td>{{ item.address }}</td>     <!-- ที่อยู่ -->
          <td>{{ item.phone }}</td>       <!-- เบอร์โทร -->
          <td>{{ item.image }}</td>    <!-- รูปภาพ -->
          <td>{{ item.username }}</td>
          
        </tr>
      </tbody>
    </table>

    <!-- Loading: แสดงระหว่างรอข้อมูล -->
    <div v-if="loading" class="text-center">
      <p>กำลังโหลดข้อมูล...</p>
    </div>

    <!-- Error: แสดงเมื่อเกิดข้อผิดพลาด -->
    <div v-if="error" class="alert alert-danger">
      {{ error }}
    </div>
  </div>
</template>

<script>
// import ฟังก์ชันจาก Vue (Composition API)
import { ref, onMounted } from "vue";

export default {
  name: "CustomerList", // ชื่อ component

  setup() {
    // -----------------------------
    // state (ตัวแปร reactive)
    // -----------------------------
    const employees = ref([]); // เก็บข้อมูลลูกค้า (array)
    const loading = ref(true); // สถานะโหลดข้อมูล
    const error = ref(null);   // เก็บ error

    // -----------------------------
    // ฟังก์ชันดึงข้อมูลจาก API
    // -----------------------------
    const fetchdata = async () => {
      try {
        // เรียก API (PHP)
        const response = await fetch("http://localhost/final_68709054/php_api/show_employee.php");

        // ตรวจสอบว่าการเรียกสำเร็จหรือไม่
        if (!response.ok) {
          throw new Error("ไม่สามารถดึงข้อมูลได้");
        }

        // แปลง response เป็น JSON
        employees.value = await response.json();

      } catch (err) {
        // ถ้า error ให้เก็บข้อความไว้แสดง
        error.value = err.message;

      } finally {
        // ไม่ว่าจะสำเร็จหรือ error ให้หยุด loading
        loading.value = false;
      }
    };

    // -----------------------------
    // lifecycle: ทำงานเมื่อ component โหลดเสร็จ
    // -----------------------------
    onMounted(() => {
      fetchdata(); // เรียก API ทันที
    });

    // -----------------------------
    // return ค่าไปใช้ใน template
    // -----------------------------
    return {
      employees,
      loading,
      error
    };
  }
};
</script>