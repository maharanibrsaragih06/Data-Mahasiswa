$(document).ready(function() {
    // Counter untuk nomor urut
    let counter = 1;
    
    // Handle form submission
    $('#formMahasiswa').on('submit', function(e) {
        e.preventDefault(); // Mencegah reload halaman
        
        // Ambil nilai dari form
        const nim = $('#nim').val().trim();
        const nama = $('#nama').val().trim();
        
        // Validasi input
        if (!nim || !nama) {
            alert('NIM dan Nama harus diisi!');
            return;
        }
        
        // Tambahkan data ke tabel
        tambahDataKeTabel(nim, nama);
        
        // Reset form
        $('#formMahasiswa')[0].reset();
        
        // Fokus kembali ke input NIM
        $('#nim').focus();
    });
    
    // Fungsi untuk menambahkan data ke tabel
    function tambahDataKeTabel(nim, nama) {
        const newRow = `
            <tr data-nim="${nim}">
                <td>${counter}</td>
                <td>${nim}</td>
                <td>${nama}</td>
                <td>
                    <button class="btn-hapus" data-nim="${nim}">Hapus</button>
                </td>
            </tr>
        `;
        
        // Tambahkan row ke tabel
        $('#tabelMahasiswa tbody').append(newRow);
        
        // Increment counter
        counter++;
    }
    
    // Handle klik tombol hapus (event delegation)
    $('#tabelMahasiswa').on('click', '.btn-hapus', function() {
        const nim = $(this).data('nim');
        hapusData(nim);
    });
    
    // Fungsi untuk menghapus data
    function hapusData(nim) {
        if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
            $(`tr[data-nim="${nim}"]`).remove();
            
            // Update nomor urut
            updateNomorUrut();
        }
    }
    
    // Fungsi untuk update nomor urut setelah penghapusan
    function updateNomorUrut() {
        $('#tabelMahasiswa tbody tr').each(function(index) {
            $(this).find('td:first').text(index + 1);
        });
        
        // Update counter
        counter = $('#tabelMahasiswa tbody tr').length + 1;
    }
});